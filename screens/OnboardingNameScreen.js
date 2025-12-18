import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';

export default function OnboardingNameScreen({ navigation }) {
  const [name, setName] = useState('');

  const handleNext = () => {
    if (name.trim()) {
      navigation.replace('OnboardingBio', { name: name });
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

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="你的綽號"
            placeholderTextColor="#888888"
            value={name}
            onChangeText={setName}
            autoFocus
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
    marginBottom: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  inputContainer: {
    marginBottom: 100,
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
