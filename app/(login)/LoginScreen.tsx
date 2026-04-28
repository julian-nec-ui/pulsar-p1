import React, { useState } from 'react';
import { router } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
/**
 * A modern and functional Login Screen component for React Native.
 * Uses standard React Native styling for maximum compatibility.
 */
const LoginScreen: React.FC = () => {
  // State for form inputs
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  /**
   * Handles the primary login button press.
   */
  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password.');
      return;
    }
    // In a real app, you would implement API calls here.
    console.log('Attempting login with:', { email, password });
    Alert.alert(
      'Success',
      `Welcome back, ${email}! (Check console for credentials)`
    );
  };

  return (
    <View style={styles.container}>
      {/* Header/Logo Section */}
      <View style={styles.header}>
        <Text style={styles.logoText}>MyApp</Text>
        <Text style={styles.tagline}>Welcome back!</Text>
      </View>

      {/* Form Section */}
      <View style={styles.formContainer}>
        {/* Email Input */}
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="your@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Password Input */}
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />

        {/* Primary Login Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>LOG IN</Text>
        </TouchableOpacity>
      </View>

      {/* Separator */}
      <View style={styles.separatorContainer}>
        <View style={styles.separatorLine} />
        <Text style={styles.separatorText}>OR</Text>
        <View style={styles.separatorLine} />
      </View>

      {/* Social Login Buttons */}
      <View style={styles.socialButtonsContainer}>
        <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
          <Image
            source={require('../../assets/icons/google.png')}
            style={styles.icon}
          />
          <Text style={styles.socialButtonText}>Continue with Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
          <Image
            source={require('../../assets/icons/apple.png')}
            style={styles.icon}
          />
          <Text style={styles.socialButtonText}>Continue with Apple</Text>
        </TouchableOpacity>
      </View>

      {/* Footer Links */}
      <View style={styles.footer}>
        <TouchableOpacity
          onPress={() => Alert.alert('Info', 'Forgot Password!')}
        >
          <Text style={styles.linkText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Sign Up prompt */}
        <View style={styles.signUpSection}>
          <Text style={styles.promptText}>Don't have an account? </Text>
          <TouchableOpacity 
            onPress={() => router.push('/(login)/SignUp')}
          >
            <Text style={styles.signUpText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// --- STYLESHEET ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#7CD3F8', // Light modern background
    padding: 30,
    paddingTop: 60,
    borderRadius: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoText: {
    fontSize: 56,
    fontWeight: '900',
    color: '#4F46E5', // Indigo brand color
  },
  tagline: {
    fontSize: 18,
    color: '#6B7280',
    marginTop: 8,
  },
  // Form Elements
  formContainer: {
    width: '100%',
    marginBottom: 30,
  },
  label: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    height: 55,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 20,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    marginBottom: 20,
    // Adding a subtle shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 2,
  },
  // Button
  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  // Separator
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 17,
    justifyContent: 'space-between',
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#FEFEFE',
  },
  separatorText: {
    fontSize: 14,
    color: '#191519',
    textTransform: 'uppercase',
  },
  // Social Buttons
  socialButtonsContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: 15,
    marginBottom: 30,
  },
  socialButton: {
    flexDirection: 'row',
    padding: 15,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'space-evenly',
  },
  socialButtonText: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: '600',
  },
  // Footer
  footer: {
    alignItems: 'center',
  },
  linkText: {
    color: '#4F46E5',
    fontSize: 14,
    marginBottom: 10,
  },
  signUpSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  promptText: {
    fontSize: 17,
    color: '#DCECBC',
  },
  signUpText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#4F46E5',
  },
  icon: {
    width: 24,
    height: 24,
    borderRadius: 10,
  },
});

export default LoginScreen;
