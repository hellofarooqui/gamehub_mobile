import { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthContext } from "@/context/AuthContext";
import useTournamnet from "@/hooks/useTournamnet";
import { Loader2 } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import CarromImage from "../../../assets/images/carrom.png";
import { readableDate } from "../../../utils/readableDate";
import { router } from "expo-router";
import LoadingScreen from "@/components/ui/LoadingScreen";

export default function Tournaments() {
  //const { user } = useContext(AuthContext);
  const [allTournaments, setAllTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { getAllTournaments } = useTournamnet();
  //   const navigate = useNavigate();

  const fetchTournaments = async () => {
    try {
      const tournaments = await getAllTournaments();
      //console.log("Fetched tournaments:", tournaments);
      setAllTournaments(tournaments);
    } catch (error) {
      console.error("Error fetching tournaments:", error);
      //setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchTournaments();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <LinearGradient colors={["#667eea", "#764ba2"]} className="flex-1">
          <LoadingScreen />
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <LinearGradient colors={["#667eea", "#764ba2"]} className="flex-1">
        <View className="flex-1 pb-20">
          <View className="w-full h-16 flex-row items-center bg-slate-200/30 blur px-6">
            <Text className="text-2xl text-amber-500 font-bold">
              All Tournaments
            </Text>
          </View>

          <FlatList
            data={allTournaments || []}
            keyExtractor={(item) => item._id}
            contentContainerStyle={{ padding: 24 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item: tournament }) => (
              <TouchableOpacity
                onPress={() => router.push(`/tournaments/${tournament._id}`)}
                className="p-4 border-2 bg-slate-200/20 border-slate-200/40 rounded-[10px] mb-4 flex-row gap-x-4 items-center"
              >
                <Image source={CarromImage} className="w-16 h-16" />
                <View>
                  <Text className="text-lg font-bold text-slate-200">
                    {tournament?.name}
                  </Text>

                  <Text className="text-sm text-gray-300 mt-2">
                    {readableDate(tournament?.startDate)} -{" "}
                    {readableDate(tournament?.endDate)}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
            ListEmptyComponent={() => (
              <Text className="text-center text-white mt-8">
                No tournaments available
              </Text>
            )}
          />
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}
