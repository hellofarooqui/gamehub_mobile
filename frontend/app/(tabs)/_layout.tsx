import { Tabs } from "expo-router";
import React, { useState } from "react";
import { Platform, Text, View } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { LinearGradient } from "expo-linear-gradient";

import {BellDot, Gamepad2, House, User } from 'lucide-react-native';
import { Camera } from 'lucide-react-native';
import HomeForLogin from "@/components/HomeForLogin";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  if (!isLoggedIn) {
    return <HomeForLogin />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#ffffff",
        tabBarInactiveTintColor: "#rgba(255,255,255,0.7)",
        headerShown: true,
        tabBarStyle: {
          backgroundColor: "transparent",
          borderTopWidth: 0,
          height: 70, // or use paddingBottom for safe area
          paddingBottom: 20,
          paddingTop: 10,
        },
        tabBarButton: HapticTab,
        tabBarBackground: () => (
         
            <LinearGradient
              colors={["#3b82f6", "#8b5cf6"]} // blue-500 to purple-500
              className="flex-1" // NativeWind class
              style={{ flex: 1 }} // Ensure it fills the space
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          
        ),
        
      }}
    >
      <Tabs.Screen
        name="index"
        
        options={{
          title: "Home",
          headerShown: false,
          headerTransparent: true,
          headerTitle: "Dashboard",
          tabBarIcon: ({ color }) => (
           <Text><House color={color} size={28} /></Text>
          ),
        }}
      />

      <Tabs.Screen
        name="tournaments"
        options={{
          title: "Tournaments",
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Text><Gamepad2 color={color} size={28} /></Text>
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: "Notifications",
          tabBarIcon: ({ color }) => (
           <Text><BellDot color={color} size={28} /></Text>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
           <Text><User color={color} size={28} /></Text>
          ),
        }}
      />
    </Tabs>
  );
}
