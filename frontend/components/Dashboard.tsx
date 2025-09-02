import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
export default function Dashboard() {
  return (
     <SafeAreaView>
          <View>
            <Text className="text-4xl text-amber-500">Dashboard</Text>
          </View>
        </SafeAreaView>
  )
}