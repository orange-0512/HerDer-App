import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, SafeAreaView, Share } from 'react-native';
import ResultCard from '../components/ResultCard';
import { results } from '../data/QuizData';
import { supabase } from '../lib/supabase';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ResultScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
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

  const handleShare = async () => {
    try {
      const message = `我在喝Der測出的飲料人格是「${resultData.beverage}」！\n\n${resultData.description}\n\n快來測測你的飲料人格！\n#HerDer #飲料人格測驗`;
      const result = await Share.share({
        message: message,
      });
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: resultData.backgroundColor, paddingBottom: insets.bottom }]}>
      {/* Top Bar for Close */}
      <View style={[styles.topBar, { top: insets.top + 15 }]}>
        <TouchableOpacity onPress={handleRestart} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <ResultCard result={resultData} onRestart={handleRestart} onShare={handleShare} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    position: 'absolute',
    top: 10, 
    right: 20,
    zIndex: 999,
  },
  closeButton: {
    width: 36,
    height: 36,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
