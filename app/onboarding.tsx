import { View, Text } from 'react-native';
import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';

const Onboarding = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView className='flex-1 bg-background'>
        <Text>Onboarding</Text>
        <Link href="/">Back</Link>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default Onboarding;
