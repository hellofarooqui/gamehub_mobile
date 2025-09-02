import { AuthContext } from "@/context/AuthContext";
import useTournamnet from "@/hooks/useTournamnet";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import type TournamentType from "@/types/tournament";
import UserType from "@/types/user";
import type { AuthContextType } from "@/types/authContext";
import Toast from "react-native-toast-message";
import { readableDate } from "@/utils/readableDate";
import Games from "@/components/Games";
import PointsTable from "@/components/PointsTable";
import Teams from "@/components/Teams";
import EnrolledUsers from "@/components/EnrolledUsers";

const TournamentDetails = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error(
      "AuthContext is undefined, make sure you are using AuthProvider"
    );
  }

  const { user, token } = context;
  const [enrolled, setEnrolled] = useState(false);
  const { getTournamentById, deleteTournament, enrollIntoTournament } =
    useTournamnet();
  const params = useLocalSearchParams();
  //   const router.push = userouter.push();
  //   const tournamentId = params.id;

  const [tournament, setTournament] = useState<TournamentType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showGames, setShowGames] = useState(true);
  const [showTeams, setShowTeams] = useState(false);
  const [showPointsTable, setShowPointsTable] = useState(false);
  const [activeTab, setActiveTab] = useState("points");

  const { tournamentId } = useLocalSearchParams();
  console.log(tournamentId);

  const fetchTournamentDetails = async () => {
    setLoading(true);
    try {
      const data = await getTournamentById(tournamentId);
      if (data) {
        setTournament(data);
      } else {
        console.error("Tournament not found");
      }
    } catch (error) {
      console.error("Error fetching tournament details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTournament = async () => {
    if (window.confirm("Are you sure you want to delete this tournament?")) {
      try {
        const response = await deleteTournament(tournamentId);
        if (response) {
          console.log("Tournament deleted successfully:", response);
          Toast.show({
            type: "success",
            text1: "Tournament deleted successfully",
          });
          //toast.success("Tournament deleted successfully");
          //navigate("/all-tournaments"); // Redirect to tournaments list
          router.replace("/tournaments");
          // Optionally, redirect or update state after deletion
        }
      } catch (error) {
        console.error("Error deleting tournament:", error);
      }
    }
  };

  const handleEnroll = async () => {
    if (!user || !token) {
      //   toast.error("User is not authenticated");
      Toast.show({
        type: "error",
        text1: "User is not authenticated",
      });
      //   navigate("/login");
      router.push("/login");
      return;
    }

    try {
      const response = await enrollIntoTournament(tournamentId);
      if (response) {
        console.log("Successfully enrolled into tournament:", response);
        // toast.success("Successfully enrolled into tournament");
        Toast.show({
          type: "success",
          text1: "Successfully enrolled into tournament",
        });
      }
    } catch (error) {
      console.error("Error enrolling into tournament:", error);
    }
  };

  useEffect(() => {
    if (tournament && user) {
      if (tournament?.enrolledUser.find((u) => u._id === user._id)) {
        setEnrolled(true);
      } else {
        setEnrolled(false);
      }
    }
  }, [tournament]);

  useEffect(() => {
    fetchTournamentDetails();
  }, []);

  return (
    <SafeAreaView className="flex-1" style={{ flex: 1 }} edges={["top"]}>
      <LinearGradient colors={["#667eea", "#764ba2"]} className="flex-1">
        <View className="flex-1 pb-20">
          <View className="bg-slate-200/20  border-2 border-slate-200/40 px-4 py-2">
            <Text className="text-2xl font-bold text-slate-200">
              {tournament?.name}
            </Text>
            <Text className="mt-2 text-slate-200/60">
              {readableDate(tournament?.startDate)} -{" "}
              {readableDate(tournament?.endDate)}
            </Text>
          </View>

          {tournament?.status == "live" && (
            <View className="w-full mt-2">
              <View className="w-full p-4 flex flex-row gap-x-4">
                <TouchableOpacity
                  onPress={() => setActiveTab("games")}
                  className="rounded-full overflow-hidden"
                >
                  {activeTab === "games" ? (
                    <View className="bg-slate-200  rounded-full px-4 py-2">
                      <Text className="text-center text-slate-700 text-lg">
                        Games
                      </Text>
                    </View>
                  ) : (
                    <View className="bg-slate-200/30 rounded-full px-4 py-2">
                      <Text className="text-center text-slate-100 text-lg">
                        Games
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setActiveTab("points")}
                  className="rounded-full overflow-hidden"
                >
                  {activeTab === "points" ? (
                    <View className="bg-slate-200  rounded-full px-4 py-2">
                      <Text className="text-center text-slate-700 text-lg">
                        Points
                      </Text>
                    </View>
                  ) : (
                    <View className="bg-slate-200/30 rounded-full px-4 py-2">
                      <Text className="text-center text-slate-100 text-lg">
                        Points
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setActiveTab("teams")}
                  className="rounded-full overflow-hidden"
                >
                  {activeTab === "teams" ? (
                    <View className="bg-slate-200  rounded-full px-4 py-2">
                      <Text className="text-center text-slate-700 text-lg">
                        Teams
                      </Text>
                    </View>
                  ) : (
                    <View className="bg-slate-200/30 rounded-full px-4 py-2">
                      <Text className="text-center text-slate-100 text-lg">
                        Teams
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          )}

          {tournament?.status == "live" ||
          tournament?.status == "completed" ||
          tournament?.status == "cancelled" ? (
            <View>
              {activeTab == "games" && <Games tournamentId={tournament?._id} />}
              {activeTab == "points" && <PointsTable tournamentId={tournament?._id} />}
              {activeTab == "teams" && <Teams tournamentId={tournament?._id} />}
            </View>
          ) : (
            <View className="flex  gap-y-4 flex-col items-start">
              <View className="flex flex-row gap-x-2 items-center p-4">
                <View className="text-center bg-yellow-200/20 py-2 px-4 rounded-lg border-yellow-200/40 border-2">
                  <Text className=" text-slate-200 text-[18px]">Upcoming...</Text>
                </View>
                <TouchableOpacity onPress={handleEnroll}>
                  {enrolled ? (
                    <Text className="bg-emerald-200 text-emerald-950 text-[18px] py-2 px-4 rounded-lg">
                      "Enrolled"
                    </Text>
                  ) : (
                    <Text className="bg-emerald-200 text-emerald-950 text-[18px] py-2 px-4 rounded-lg">
                      Enroll
                    </Text>
                  )}
                </TouchableOpacity>
                {/* <button
                onClick={handleEnroll}
                className="bg-emerald-200 text-emerald-950 py-2 px-4 rounded-lg"
              >
                {enrolled ? "Enrolled" : "Enroll"}
              </button> */}
              </View>

              <EnrolledUsers players={tournament?.enrolledUser} />
            </View>
          )}
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};
export default TournamentDetails;

// <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
//   <LinearGradient colors={["#667eea", "#764ba2"]} className="flex-1">
//     <View className="flex-1 pb-20"></View>
