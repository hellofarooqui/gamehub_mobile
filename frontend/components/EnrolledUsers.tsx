import type UserType from '@/types/user'
import { View, Text } from 'react-native'
export default function EnrolledUsers({players} : {players : [UserType]}) {
  return (
    <View>
      <Text>EnrolledUsers</Text>
    </View>
  )
}