import { Text } from 'react-native';
import React from 'react';
import { styled } from 'nativewind';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';

const SafeAreaView = styled(RNSafeAreaView);

const Insights = () => {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text>Insights</Text>
      <Link href="/">Back</Link>
    </SafeAreaView>
  );
};

export default Insights;
