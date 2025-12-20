import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Image } from 'react-native';

import { supabase } from '../lib/supabase';
// ... other imports ...

export default function OnboardingBioScreen({ navigation, route }) {
  const [bio, setBio] = useState('');
  const { name } = route.params || {};
  const [loading, setLoading] = useState(false);

  const handleNext = async () => {
    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        // If bio is empty, use default or empty string
        const bioToSave = bio.trim() || '這傢伙很懶，什麼都沒寫'; 
        const { error } = await supabase
          .from('profiles')
          .update({ bio: bioToSave, updated_at: new Date() })
          .eq('id', session.user.id);
        
        if (error) console.error('Error saving bio:', error);
      }
    } catch (e) {
      console.error('Exception saving bio:', e);
    } finally {
      setLoading(false);
      navigation.replace('OnboardingStartQuiz', { name: name, bio: bio });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        <View style={styles.textContainer}>
          <Text style={styles.title}>簡單的介紹你自己吧！</Text>
          <Text style={styles.subtitle}>讓飲伴可以更快的認識你</Text>
        </View>

        {/* Illustration */}
        <View style={styles.imageContainer}>
          <Image 
            source={require('../assets/onboarding_bio.png')} 
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="你的簡介"
            placeholderTextColor="#888888"
            value={bio}
            onChangeText={setBio}
            multiline
            textAlignVertical="top"
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.button}
            onPress={handleNext}
          >
            <Text style={styles.buttonText}>完成</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.skipButton}
            onPress={handleNext}
          >
            <Text style={styles.buttonText}>略過</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C8EF1E',
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 20, // Reduced
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 15,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
    height: 120, // Fixed height
  },
  illustration: {
    width: '100%',
    height: '100%',
  },
  inputContainer: {
    marginBottom: 30, // Reduced
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    height: 150, // Slightly reduced
    padding: 20,
    fontSize: 16,
    color: '#000000',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonContainer: {
    alignItems: 'center',
    gap: 15,
  },
  button: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 40,
    width: 120,
    alignItems: 'center',
  },
  skipButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 40,
    width: 120,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '500',
  },
});
