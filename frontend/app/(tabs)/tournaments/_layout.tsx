import { Stack } from "expo-router";

const TournamentLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false, title: "Tournaments" }}
      />
      <Stack.Screen
        name="[tournamentId]"
        options={{
          headerShown: false,
          title: "Tournament Details",
          presentation: "card",
        }}
      />
    </Stack>
  );
};


export default TournamentLayout;