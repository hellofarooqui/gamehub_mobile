import { AuthContext } from '@/context/AuthContext';
import { useContext, useEffect, useState } from 'react';
import { View, Text, TextInputComponent, TextInput, TouchableOpacity } from 'react-native'

import useTeams from '@/hooks/useTeams';
import LoadingScreen from './ui/LoadingScreen';
import ErrorScreen from './ui/ErrorScreen';

const defaultNewTeam = {
  name: "",
};

export default function Teams({tournamentId}) {

    //const {token} = useContext(AuthContext);
  //const params = useParams();
  //const navigate = useNavigate();
  const [teams, setTeams] = useState([]);
  const [newTeam, setNewTeam] = useState(defaultNewTeam);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const [showAddTeamModal, setShowAddTeamModal] = useState(false);

  const { getTournamentTeams, createTeam } = useTeams();
  //const tournamentId = params.id;

  const fetchTeams = async () => {
    try {
      const teamsFetched = await getTournamentTeams(tournamentId);
      if (teams) {
        //console.log("Teams fetched successfully:", teamsFetched);
        setTeams(teamsFetched);
      }
    } catch (error) {
      console.error("Error fetching teams:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTeam = async (e) => {
    e.preventDefault();
    
    if (!newTeam.name.trim()) {
      alert("Please enter a team name");
      return;
    }
    try {
        console.log("Creating team with data:", newTeam);
      const createdTeam = await createTeam(tournamentId, newTeam);
      if (createdTeam) {
        console.log("Team created successfully:", createdTeam);
        setTeams((prevTeams) => [...prevTeams, createdTeam]);
        setShowAddTeamModal(false);
      }
    } catch (error) {
      console.error("Error creating team:", error);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchTeams();
  }, []);

  
  if (loading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <ErrorScreen message="Error fetching teams" />
    );
  }

  return (
    <View className="w-full h-screen font-dynapuff">
      <View className="w-full flex flex-col gap-y-4 text-xl font-semibold text-light-brown-03 py-2">
        <View className="flex justify-between items-center pb-2">
          <Text className="text-2xl text-white">Teams</Text>
          {token && <TouchableOpacity
            onPress={() => setShowAddTeamModal(true)}
            className="bg-gradient-to-r from-[#FFA9CC] via-[#FEB2A4] to-[#FFC36B] shadow-pink-300/30 shadow-md text-slate-700 px-6 py-2 rounded-full text-sm"
          >
            Add
          </TouchableOpacity>}
        </View>
        {teams.length < 1 ? <p>No Teams Found</p> : <View className="flex flex-col gap-y-4">{teams.map(team => <TournamentTeamCard key={team._id} team={team} />)}</View>}
      </View>
      {showAddTeamModal && (
        <View className="absolute top-0 left-0 w-full h-full bg-black/50 flex items-center justify-center">
          <View className="bg-purple-02 p-6 rounded-lg text-light-brown-03">
            <Text className="text-xl font-semibold mb-4">Add New Team</Text>
            <View  className="flex flex-col gap-y-4">
              <TextInput
                onChange={(e) =>
                  setNewTeam({ ...newTeam, name: e.target.value })
                }
               
                placeholder="Team Name"
                className="p-2 border-3 border-yellow-300/40 rounded-[10px] focus:outline-none focus:border-yellow-300/70"
              />

              <TouchableOpacity
                
                className="bg-yellow-01 text-purple-01 p-2 rounded-[10px] mt-6"
                onPress={handleAddTeam}
              >
                <Text>Add Team</Text>
              </TouchableOpacity>
              <TouchableOpacity
                
                onPress={() => setShowAddTeamModal(false)}
                className="bg-red-500 text-white p-2 rounded-[10px]"
              >
                <Text>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}