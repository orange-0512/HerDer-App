import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Image } from 'react-native';

export default function OnboardingStartQuizScreen({ navigation, route }) {
  const { name, bio } = route.params || {};

  const handleStart = () => {
    // Pass name and bio to Quiz, or save them in App context via a callback if we had one here.
    // Since App.js manages state, we might need to pass them through navigation params to Quiz,
    // and then Quiz passes them to Loading -> Result -> App.
    // OR, better: App.js can provide a setter function if we pass it down, 
    // but for now let's pass them as params to the Quiz flow.
    navigation.replace('Quiz', { name: name, bio: bio });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>接下來，需要運用你的3分鐘</Text>
          <Text style={styles.subtitle}>測出你的飲料人格！</Text>
        </View>

        <Image 
          source={require('../assets/intro_characters.png')} 
          style={styles.characterImage}
          resizeMode="contain"
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.button}
            onPress={handleStart}
          >
            <Text style={styles.buttonText}>開始！</Text>
          </TouchableOpacity>
        </View>
      </View>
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
    alignItems: 'center',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
  },
  characterImage: {
    width: '100%',
    height: 180,
    marginBottom: 40,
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
    paddingHorizontal: 50,
  },
  buttonText: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '500',
  },
});
