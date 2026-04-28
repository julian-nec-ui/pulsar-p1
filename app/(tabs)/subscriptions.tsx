import { View } from 'react-native';
import { Link } from 'expo-router';
import {styled} from 'nativewind';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';
import LoginScreen from '@/app/(login)/LoginScreen';

const SafeAreaView = styled(RNSafeAreaView);

const Subscriptions = () => {
  return (
    <SafeAreaView className='flex-1 bg-background p-5'>
        <LoginScreen />
    </SafeAreaView>
  )
}

export default Subscriptions;