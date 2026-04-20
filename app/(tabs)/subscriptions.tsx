import { Text } from 'react-native';
import { Link } from 'expo-router';
import {styled} from 'nativewind';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';

const SafeAreaView = styled(RNSafeAreaView);

const Subscriptions = () => {
  return (
    <SafeAreaView className='flex-1 bg-background p-5'>
      <Text>Subscriptions</Text>
      <Link href="/">Go Back</Link>
    </SafeAreaView>
  )
}

export default Subscriptions;