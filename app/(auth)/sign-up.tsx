import { Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';

const SignUp = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView className='flex-1 items-center justify-center p-5 bg-background'>
        <Text>Sign Up</Text>
        <Link href="/">Back</Link>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default SignUp;
