import { Link } from 'expo-router';
import { Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const SignIn = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-background items-center p-5">
        <Text>Sign In Palooza</Text>
        <Link href="/">Back</Link>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default SignIn;
