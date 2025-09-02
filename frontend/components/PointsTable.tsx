import { useLocalSearchParams } from 'expo-router';
import { View, Text, FlatList } from 'react-native'
import usePointsTable from '@/hooks/usePointsTable';
import { useEffect, useState } from 'react';
import LoadingScreen from './ui/LoadingScreen';
import ErrorScreen from './ui/ErrorScreen';
import abbrevation from '@/utils/abbreavation';

export default function PointsTable({tournamentId}: {tournamentId?: string}) {

    // const params = useLocalSearchParams();
    // const tournamentId = params.id;
    const {fetchTournamentPointsTable} = usePointsTable()
    const [pointsTable, setPointsTable] = useState();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

        const fetchPointsTable = async () => {
        setLoading(true);
        try {
            const data = await fetchTournamentPointsTable(tournamentId);
            if (data) {
                console.log("Points table fetched successfully:", data.entries);
                setPointsTable(data.entries);
            } else {
                console.error("Points table not found");
            }
        } catch (error) {
            console.error("Error fetching points table:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchPointsTable();
    },[])

    if(loading) {
        return (
           <LoadingScreen/>
        );
    }
    if(error) {
        return (
            <ErrorScreen message={`Error fetching points table: ${error?.message}`} />
        );
    }

  return (
    <View style={{ padding: 20, borderRadius: 16, overflow: 'hidden' }}>
      {/* Header Row */}
      <View className="flex-row bg-slate-200/30 rounded-t-2xl">
        <Text className="flex-1 py-3 text-center text-slate-200 text-base font-semibold border-b border-slate-200/30">
          Team
        </Text>
        <Text className="w-12  py-3 text-center text-slate-200 border-b border-slate-200/30">
          P
        </Text>
        <Text className="w-12  py-3 text-center text-slate-200 border-b border-slate-200/30">
          W
        </Text>
        <Text className="w-12  py-3 text-center text-slate-200 border-b border-slate-200/30">
          L
        </Text>
        <Text className="w-12  py-3 text-center text-slate-200 border-b border-slate-200/30">
          D
        </Text>
        <Text className="w-16  py-3 text-center text-slate-200 border-b border-slate-200/30">
          Points
        </Text>
      </View>

      {/* Body Rows */}
      {pointsTable && pointsTable.length > 0 ? (
        <FlatList
          data={pointsTable}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => (
            <View className="py-2 flex-row border-b border-slate-200/30 last:border-b-0 last:rounded-b-2xl bg-slate-200/10" style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', }}>
              <Text className="flex-1 py-3 text-center text-slate-200 text-base">
                {abbrevation(item.team.name)}
              </Text>
              <Text className="w-12  text-center text-slate-200">
                {item.gamesPlayed}
              </Text>
              <Text className="w-12  text-center text-slate-200">
                {item.wins}
              </Text>
              <Text className="w-12  text-center text-slate-200">
                {item.losses}
              </Text>
              <Text className="w-12  text-center text-slate-200">
                {item.draws}
              </Text>
              <Text className="w-16 py-3 text-center text-slate-200">
                {item.points}
              </Text>
            </View>
          )}
        />
      ) : (
        <View className="py-4">
          <Text className="text-center text-slate-400">
            No points table entries found.
          </Text>
        </View>
      )}
    </View>
  );
}