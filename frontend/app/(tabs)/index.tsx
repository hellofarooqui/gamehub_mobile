import Dashboard from "@/components/Dashboard";
import HomeForLogin from "@/components/HomeForLogin";
import { LinearGradient } from "expo-linear-gradient";
import { Target, User } from "lucide-react-native";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  return (
    <SafeAreaView>
      <View className="h-36 w-full">
        <LinearGradient colors={["#667eea", "#764ba2"]} className="flex-1">
          <View className="flex-1 justify-start items-start p-6">
            <View className="flex-row gap-x-4 items-center">
              <View className="w-12 h-12 bg-blue-500/70 rounded-full justify-center items-center">
                {/* ✅ Icon directly, no <Text> */}
                <User className="bg-purple-500" color={"blue"} size={24} />
              </View>
              <View className="gap-y-2">
                <Text className="text-3xl font-bold text-white">
                  Hi, Mubasshir
                </Text>
                <Text className="text-white text-[18px]">Hyderabad, India</Text>
              </View>
            </View>
          </View>
        </LinearGradient>
      </View>

      <View className="px-6 static -top-6">
        <View className="bg-white p-6 rounded-[12px] boxShadow-md flex-row justify-between gap-4">
          <View className="bg-gray-100 p-4 rounded-lg flex-1">
            <Text className="font-bold text-gray-700 text-center">
              Find Tournaments
            </Text>
          </View>
          <View className="bg-gray-100 p-4 rounded-lg flex-1">
            <Text className="font-bold text-gray-700 text-center">
              Find Tournaments
            </Text>
          </View>
          <View className="bg-gray-100 p-4 rounded-lg flex-1">
            <Text className="font-bold text-gray-700 text-center">
              Find Tournaments
            </Text>
          </View>
        </View>

        <View className="mt-6">
          <Text className="text-2xl font-bold">Browse by Game</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, paddingRight: 24 }}
            className="py-4"
          >
            {/* ✅ No <Text> around <Target /> */}
            <View className="bg-white w-28 h-28 rounded-lg boxShadow-lg gap-y-2 justify-center items-center">
              <Target />
              <Text>Game 1</Text>
            </View>

            <View className="bg-white w-28 h-28 rounded-lg boxShadow-lg gap-y-2 justify-center items-center">
              <Target />
              <Text>Game 1</Text>
            </View>

            <View className="bg-white w-28 h-28 rounded-lg boxShadow-lg gap-y-2 justify-center items-center">
              <Target />
              <Text>Game 1</Text>
            </View>

            <View className="bg-white w-28 h-28 rounded-lg boxShadow-lg gap-y-2 justify-center items-center">
              <Target />
              <Text>Game 1</Text>
            </View>

            <View className="bg-white w-28 h-28 rounded-lg boxShadow-lg gap-y-2 justify-center items-center">
              <Target />
              <Text>Game 1</Text>
            </View>
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default HomeScreen;
