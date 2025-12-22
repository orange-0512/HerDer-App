import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function WelcomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.content}>
        {/* Illustration Area - Outside the card */}
        <Image 
          source={require('../assets/welcome_illustration.png')} 
          style={styles.illustration}
          resizeMode="contain"
        />

        {/* White Card Area */}
        <View style={styles.card}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image source={require('../assets/logo.png')} style={styles.logoImage} resizeMode="contain" />
          </View>

          {/* Buttons Container */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.loginButton}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.loginButtonText}>登入</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.signupButton}
              onPress={() => navigation.navigate('SignUp')}
            >
              <Text style={styles.signupButtonText}>註冊</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.quickButton}
              onPress={() => navigation.navigate('QuickExperience')}
            >
              <Text style={styles.quickButtonText}>快速體驗</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFADE', // Light cream background
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20, // Reduced padding for the card to fit nicely
  },
  illustration: {
    width: 252, // Reduced by 10% (from 280)
    height: 162, // Reduced by 10% (from 180)
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 40,
    paddingVertical: 50,
    paddingHorizontal: 30,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoImage: {
    width: 200,
    height: 80,
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
    alignItems: 'center',
  },
  loginButton: {
    width: '100%',
    backgroundColor: '#C8EF1E', // Lime Green
    borderRadius: 30,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  loginButtonText: {
    fontSize: 16,
    color: '#444444',
    fontWeight: '500',
    letterSpacing: 1,
  },
  signupButton: {
    width: '100%',
    backgroundColor: '#9DA5FF', // Periwinkle Blue
    borderRadius: 30,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  signupButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
    letterSpacing: 1,
  },
  quickButton: {
    marginTop: 20,
    padding: 10,
  },
  quickButtonText: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '500',
    letterSpacing: 1,
  },
});
