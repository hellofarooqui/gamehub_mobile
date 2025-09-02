import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
export default function Profile() {
  return (
    <SafeAreaView>
          <View>
            <Text className="text-4xl text-amber-500">Profile</Text>
          </View>
        </SafeAreaView>
  )
}