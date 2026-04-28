import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {router} from 'expo-router';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';
import { styled } from 'nativewind';
import { components } from '@/constants/theme';
// Define the props for the component (optional, but good practice)
interface SignUpProps {}

/**
 * Modern Sign Up Page Component
 * Uses NativeWind for styling (Tailwind CSS for React Native).
 */

const SafeAreaView = styled(RNSafeAreaView);

const SignUpPage: React.FC<SignUpProps> = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

  const handleSignUp = () => {
    if (!email || !password || !username) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    // In a real app, you would call an API here
    console.log('Signing up with:', { username, email, password });
    Alert.alert('Success', 'Account created successfully! Redirecting...');
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="p-6 flex-1">
        {/* Header/Logo Section */}
        <View className="items-center mb-12">
          <Text className="text-4xl font-extrabold text-indigo-600">MyApp</Text>
          <Text className="text-xl text-gray-500 mt-1">
            Create your account
          </Text>
        </View>

        {/* Form Container */}
        <View className="bg-white p-8 rounded-xl shadow-2xl space-y-6">
          {/* Username Input */}
          <View className="items-center">
            <Text className="text-gray-700 text-lg mb-2 font-medium">
              Username
            </Text>
            <TextInput
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-400 transition duration-150 shadow-sm"
              placeholder="Enter your username"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

          {/* Email Input */}
          <View className="items-center">
            <Text className="text-gray-700 text-lg mt-4 mb-1 font-medium">
              Email Address
            </Text>
            <TextInput
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-400 transition duration-150 shadow-sm"
              placeholder="you@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password Input */}
          <View className="items-center">
            <Text className="text-gray-700 mt-4 text-lg mb-1 font-medium">
              Password
            </Text>
            <TextInput
              className="w-full px-4 py-3 border mb-8 border-gray-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-400 transition duration-150 shadow-sm"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={true}
            />
          </View>

          {/* Sign Up Button */}
          <TouchableOpacity
            onPress={handleSignUp}
            className="w-full bg-indigo-600 py-3 rounded-lg items-center shadow-md active:bg-indigo-700 transition duration-150"
          >
            <Text className="text-white text-xl font-bold tracking-wider">
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>

        {/* Separator and Login Link */}
        <View className="mt-10 flex-row items-center justify-center">
          <View className="flex-1 border-t mb-6 border-[#ca18ca] mx-2" />
          <Text className="text-[#ca18ca] px-4 mb-6 text-sm uppercase">or</Text>
          <View className="flex-1 border-t mb-6 border-[#ca18ca] mx-2" />
        </View>

        <TouchableOpacity
          onPress={() => alert('Navigating to Login Screen')}
          className="flex-row items-center justify-center py-3 bg-white rounded-lg border border-gray-200 shadow-sm active:bg-gray-100 transition duration-150"
        >
          <Text className="text-indigo-600 text-lg font-semibold">
            Sign in with Email
          </Text>
        </TouchableOpacity>

        {/* Bottom Link */}
        <View className="mt-8 items-center">
          <Text className="text-gray-500 text-sm">
            Already have an account?{' '}
            <Text onPress={() => router.push('/(login)/LoginScreen')} className="text-indigo-600 font-semibold">Log In</Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SignUpPage;
