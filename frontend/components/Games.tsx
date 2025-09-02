import { AuthContext } from "@/context/AuthContext";
import { useContext, useEffect, useState } from "react";
import { View, Text, FlatList, ScrollView } from "react-native";
import useGame from "@/hooks/useGame";
import LoadingScreen from "./ui/LoadingScreen";

import GameListCard from "./GameListCard";

export default function Games({ tournamentId }: { tournamentId: string }) {
  const [showAddNewGameModal, setShowAddNewGameModal] = useState(false);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { token } = useContext(AuthContext);

  const { getGames } = useGame();

  const fetchGames = async (tournamentId) => {
    try {
      const fetchedGames = await getGames(tournamentId);
      setGames(fetchedGames);
    } catch (error) {
      console.error("Error fetching games:", error);
      setError(error);
    } finally {
      setLoading(false);
      //console.log("Games fetched successfully:", games);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchGames(tournamentId);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  if (error)
    return (
      <View>
        <Text>Error fetching games: {error?.message}</Text>
      </View>
    );

  return (
    // <View className="p-4">
    //   {/* <FlatList data={games}
    //     keyExtractor={(item) => item._id}
    //     renderItem={({item}) => (<GameListCard game={item} />)}
    //     showsVerticalScrollIndicator={false}
    //     /> */}

    // </View>
    <View className="pb-36">
      <ScrollView className="p-4">
        {games.map((game) => (
          <GameListCard key={game?._id} game={game} />
        ))}
      </ScrollView>
    </View>
  );
}
