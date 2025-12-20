import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Image } from 'react-native';

import { supabase } from '../lib/supabase';
// ... other imports ...

export default function OnboardingNameScreen({ navigation }) {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleNext = async () => {
    // ... existing logic
    if (name.trim()) {
      setLoading(true);
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const { error } = await supabase
            .from('profiles')
            .update({ username: name.trim(), updated_at: new Date() })
            .eq('id', session.user.id);
          
          if (error) console.error('Error saving name:', error);
        }
      } catch (e) {
        console.error('Exception saving name:', e);
      } finally {
        setLoading(false);
        // Navigate anyway, even if save failed (don't block user flow)
        navigation.replace('OnboardingBio', { name: name });
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        <View style={styles.textContainer}>
          <Text style={styles.title}>歡迎來到喝der</Text>
          <Text style={styles.subtitle}>請告訴我要怎麼稱呼你</Text>
        </View>

        {/* Illustration */}
        <View style={styles.imageContainer}>
          <Image 
            source={require('../assets/onboarding_name.png')} 
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="你的綽號"
            placeholderTextColor="#888888"
            value={name}
            onChangeText={setName}
            autoFocus={false} // Prevent keyboard from covering image initially
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, !name.trim() && styles.buttonDisabled]}
            onPress={handleNext}
            disabled={!name.trim()}
          >
            <Text style={styles.buttonText}>完成</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C8EF1E', // Lime green/yellow from image
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 20, // Reduced margin
    marginTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 15,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 30,
    height: 150, // Fixed height for area
  },
  illustration: {
    width: '100%',
    height: '100%',
  },
  inputContainer: {
    marginBottom: 50, // Reduced bottom margin
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    height: 60,
    paddingHorizontal: 25,
    fontSize: 18,
    color: '#000000',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  buttonDisabled: {
    opacity: 0.5,
    borderColor: '#666666',
  },
  buttonText: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '500',
  },
});
