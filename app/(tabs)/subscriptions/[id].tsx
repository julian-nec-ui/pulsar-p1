import { View, Text } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'
import { Link } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

const SubscriptionDetails = () => {
  const {id} = useLocalSearchParams<{id: string}>();
  return (
    <SafeAreaView>
      <Text>SubscriptionDetails: {id}</Text>
      <Link href="/">Go Back</Link>
    </SafeAreaView>
  )
}

export default SubscriptionDetails