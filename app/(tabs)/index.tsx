import { Text } from 'react-native';
import { Link } from 'expo-router';
import {styled} from 'nativewind';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';

const SafeAreaView = styled(RNSafeAreaView);

export default function Index() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-[#c6e3ed] p-5">
      <Text className="text-2xl font-sans-extrabold text-success">
        Welcome to Nativewind!
      </Text>
      <Link className="mt-4 p-2 rounded-2xl text-2xl font-sans-bold bg-[#0f151b] text-[#f60f5c]" href="/onboarding">
        Go to Onboarding
      </Link>
      <Link className="mt-4 p-2 rounded-2xl text-2xl font-sans-bold bg-[#0f151b] text-[#f60f5c]" href="/(auth)/sign-in">
        Go to Sign In
      </Link> 
      <Link className="mt-4 p-2 rounded-2xl text-2xl font-sans-bold bg-[#0f151b] text-[#f60f5c]" href="/(auth)/sign-up">
        Go to Sign Up
      </Link>
      
    </SafeAreaView>
  );
}
