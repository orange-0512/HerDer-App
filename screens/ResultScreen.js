import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, SafeAreaView } from 'react-native';
import ResultCard from '../components/ResultCard';
import { results } from '../data/QuizData';
import { supabase } from '../lib/supabase';

export default function ResultScreen({ navigation, route }) {
  const { params } = route;
  const scores = params ? params.scores : null;
  // Try to get name/bio from params if passed through the flow
  const tempName = params?.name;
  const tempBio = params?.bio;

  const calculateResult = () => {
    // If resultType is passed directly, use it
    if (params && params.resultType) {
      return params.resultType;
    }

    if (!scores) return 'A'; // Default to A for testing
    
    let maxScore = -1;
    let resultType = 'A';
    
    // Order: A, B, C, D, E, F, G, H, I
    const types = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
    
    types.forEach(type => {
      if (scores[type] > maxScore) {
        maxScore = scores[type];
        resultType = type;
      }
    });
    
    return resultType;
  };

  const resultType = calculateResult();
  const resultData = results[resultType];

  useEffect(() => {
    const saveResultToSupabase = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const updates = {
            id: session.user.id,
            personality_type: resultType,
            updated_at: new Date(),
          };

          // If name or bio are passed, update them too
          if (tempName) updates.username = tempName;
          if (tempBio) updates.bio = tempBio;

          const { error } = await supabase
            .from('profiles')
            .upsert(updates);

          if (error) {
            console.error('Error updating profile:', error);
          } else {
            console.log('Profile updated with result:', resultType);
          }
        }
      } catch (e) {
        console.error('Exception updating profile:', e);
      }
    };

    saveResultToSupabase();
  }, [resultType, tempName, tempBio]);

  const handleRestart = () => {
    if (navigation.finishQuiz) {
      navigation.finishQuiz(resultType);
    } else if (navigation.replace) {
      navigation.replace('Quiz');
    } else {
      navigation.popToTop();
    }
  };

  return (
    <View style={styles.container}>
      <ResultCard result={resultData} onRestart={handleRestart} />
      
      {/* Close Button */}
      <SafeAreaView style={styles.safeArea}>
        <TouchableOpacity style={styles.closeButton} onPress={handleRestart}>
          <View style={styles.closeIconCircle}>
            <Text style={styles.closeIconText}>✕</Text>
          </View>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    alignItems: 'flex-end',
    pointerEvents: 'box-none', // Allow touches to pass through safe area view itself
  },
  closeButton: {
    padding: 20,
    marginRight: 10,
  },
  closeIconCircle: {
    width: 30,
    height: 30,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIconText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
