import { LinearGradient } from 'expo-linear-gradient';

import { View, Text, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'


export default function HomeForLogin() {
  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      className="flex-1"
    >
      <View className="flex-1 justify-center items-center px-6">
        <View className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 w-full max-w-sm">
          {/* Icon */}
          <View className="items-center mb-6">
            <View className="bg-white/20 rounded-full p-4 mb-4">
              {/* <Feather name="user" size={48} color="white" /> */}
            </View>
            <Text className="text-white text-2xl font-bold mb-2">Welcome!</Text>
            <Text className="text-white/80 text-center">
              Please login to access your dashboard and manage your account
            </Text>
          </View>

          {/* Login Button */}
          <TouchableOpacity className="bg-white rounded-2xl py-4 mb-4">
            <Text className="text-center text-gray-800 font-semibold text-lg">
              Login
            </Text>
          </TouchableOpacity>

          {/* Sign Up Button */}
          <TouchableOpacity className="border border-white/30 rounded-2xl py-4 mb-6">
            <Text className="text-center text-white font-semibold text-lg">
              Sign Up
            </Text>
          </TouchableOpacity>

          {/* Features Preview */}
          <View className="space-y-3">
            <View className="flex-row items-center">
              {/* <Feather name="check-circle" size={16} color="white" /> */}
              <Text className="text-white/80 ml-3">Access your dashboard</Text>
            </View>
            <View className="flex-row items-center">
              {/* <Feather name="check-circle" size={16} color="white" /> */}
              <Text className="text-white/80 ml-3">Track your progress</Text>
            </View>
            <View className="flex-row items-center">
              {/* <Feather name="check-circle" size={16} color="white" /> */}
              <Text className="text-white/80 ml-3">Manage your profile</Text>
            </View>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}