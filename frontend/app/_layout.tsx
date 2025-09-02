import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

import { useColorScheme } from "@/hooks/useColorScheme";

import "./../global.css";
import AuthProvider from "@/context/AuthContext";

import Toast from 'react-native-toast-message';


export default function RootLayout() {
  const isLoggedIn = false;
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (

      <AuthProvider>
        <LinearGradient colors={["#A1CEDC", "#1D3D47"]} style={{ flex: 1 }}>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
          </Stack>
          <StatusBar style="auto" />
          <Toast />
        </LinearGradient>
      </AuthProvider>
  
  );
}
