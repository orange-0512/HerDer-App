import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native'; // Added Image
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { supabase } from '../lib/supabase';
import { results } from '../data/QuizData';
import { getBeverageById } from '../data/DailyQuizData';

export default function DrinkBuddyResultScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const [buddy, setBuddy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noMatch, setNoMatch] = useState(false);

  useEffect(() => {
    const fetchBuddy = async () => {
      try {
        setLoading(true);
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
           setLoading(false);
           return;
        }
        const myId = session.user.id;

        // 1. Get my todays_beverage_id
        const { data: myProfile, error: myError } = await supabase
          .from('profiles')
          .select('todays_beverage_id')
          .eq('id', myId)
          .single();
        
        if (myError || !myProfile?.todays_beverage_id) {
           console.log('No beverage ID found for today');
           setNoMatch(true); // Should probably redirect or show error?
           setLoading(false);
           return;
        }

        const myBeverageId = myProfile.todays_beverage_id;

        // 2. Find matches
        const { data: candidates, error: candidateError } = await supabase
            .from('profiles')
            .select('*')
            .neq('id', myId)
            .eq('todays_beverage_id', myBeverageId);

        if (candidateError) throw candidateError;

        if (candidates && candidates.length > 0) {
            // Pick random
            const randomBuddy = candidates[Math.floor(Math.random() * candidates.length)];
            const pType = randomBuddy.personality_type;
            const pData = results[pType] || results['A']; // Fallback
            
            setBuddy({
                name: randomBuddy.username || '神秘飲伴',
                personalityType: pData.title.split('（')[0], // e.g. "完美型"
                traits: ['#性格關鍵字1', '#性格關鍵字2'], // Todo: Add traits to QuizData?
                bio: randomBuddy.bio || '這位飲伴很神祕，還沒寫自我介紹 : )',
                avatar: pData.avatar, // Use generated avatar based on personality
                avatarColor: pData.backgroundColor
            });
            setNoMatch(false);
        } else {
            setBuddy(null);
            setNoMatch(true);
        }

      } catch (err) {
        console.error('Error fetching buddy:', err);
        setNoMatch(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBuddy();
  }, []);

  if (loading) {
      return (
          <View style={[styles.container, { paddingTop: insets.top, justifyContent: 'center', alignItems: 'center' }]}>
              <Text>正在尋找與你有緣的飲伴...</Text>
          </View>
      );
  }

  // Fallback UI (Coupon)
  if (noMatch || !buddy) {
      return (
        <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            <View style={styles.contentContainer}>
                <View style={styles.header}>
                    <Text style={styles.headerLabel}>今日飲伴</Text>
                    <Text style={styles.headerTitle}>暫無配對</Text>
                </View>
                <View style={styles.cardContainer}>
                     <View style={styles.card}>
                        <Text style={{fontSize: 18, marginBottom: 20}}>今天大家喝的都不一樣呢！{'\n'}沒關係，我們送你一張優惠券！</Text>
                        <View style={{backgroundColor: '#FFF', padding: 20, borderRadius: 10, borderStyle: 'dashed', borderWidth: 2, borderColor: '#8A38F5'}}>
                            <Text style={{fontSize: 24, fontWeight: 'bold', color: '#8A38F5'}}>折價券 $10</Text>
                            <Text>CODE: SOLO_DRINK</Text>
                        </View>
                     </View>
                </View>
                <TouchableOpacity 
                  style={styles.backButton}
                  onPress={() => navigation.navigate('Home')}
                >
                  <Text style={styles.backButtonText}>回首頁</Text>
                </TouchableOpacity>
            </View>
        </View>
      );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <ScrollView 
        style={styles.content} 
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerLabel}>你今天的飲伴是——</Text>
          <Text style={styles.headerTitle}>{buddy.name}</Text>
        </View>

        {/* Personality Card */}
        <View style={styles.cardContainer}>
          <View style={styles.cardTag}>
            <Text style={styles.cardTagText}>飲伴的人格</Text>
          </View>
          <View style={styles.card}>
            <View style={[styles.avatarContainer, { backgroundColor: buddy.avatarColor }]}>
                 {/* Use Image for Avatar */}
                 <Image source={buddy.avatar} style={styles.avatarImage} />
            </View>
            <Text style={styles.personalityType}>{buddy.personalityType}</Text>
            {/* Traits or Description */}
            <View style={styles.traitsContainer}>
              <Text style={styles.traitText}>#{buddy.personalityType}特質</Text>
              {/* <Text style={styles.traitText}>#性格關鍵字</Text> */}
            </View>
          </View>
        </View>

        {/* Bio Card */}
        <View style={styles.cardContainer}>
          <View style={styles.cardTag}>
            <Text style={styles.cardTagText}>飲伴的自我介紹</Text>
          </View>
          <View style={styles.bioCard}>
            <Text style={styles.bioText}>{buddy.bio}</Text>
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity 
          style={styles.sayHiButton}
          onPress={() => navigation.navigate('ChatDetail', { name: buddy.name })}
        >
          <Text style={styles.sayHiButtonText}>跟飲伴Say Hi</Text>
        </TouchableOpacity>

        {/* Back to Home Button */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.backButtonText}>回首頁</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#9FB4FF', // Light Blue/Purple background
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    alignItems: 'center',
  },
  header: {
    width: '100%',
    marginBottom: 35, // 20px visual spacing + 15px tag overlap
    marginTop: 10,
  },
  headerLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 10,
    letterSpacing: 1,
  },
  headerTitle: {
    fontSize: 40,
    fontWeight: '900',
    color: '#000000',
    textAlign: 'left',
  },
  cardContainer: {
    width: '100%',
    marginBottom: 35, // 20px visual spacing + 15px tag overlap
    position: 'relative',
  },
  cardTag: {
    position: 'absolute',
    top: -15,
    left: 0,
    backgroundColor: '#8A38F5', // Purple tag
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    zIndex: 1,
  },
  cardTagText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)', // Semi-transparent white
    borderRadius: 20,
    padding: 20,
    paddingTop: 40,
    width: '100%',
    alignItems: 'center',
    minHeight: 250,
    justifyContent: 'center',
  },
  bioCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)', // Semi-transparent white
    borderRadius: 20,
    padding: 20,
    paddingTop: 40,
    width: '100%',
    minHeight: 100,
    justifyContent: 'center',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
    overflow: 'hidden', // Clip Image
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  personalityType: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#444444',
    marginBottom: 10,
    letterSpacing: 1,
  },
  traitsContainer: {
    alignItems: 'center',
  },
  traitText: {
    fontSize: 16,
    color: '#444444',
    marginBottom: 5,
    letterSpacing: 1,
  },
  bioText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#444444',
    letterSpacing: 1,
  },
  sayHiButton: {
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 30,
    paddingHorizontal: 40,
    paddingVertical: 12,
    backgroundColor: 'transparent',
    marginTop: 5,
  },
  sayHiButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  backButton: {
    marginTop: 15,
    padding: 10,
  },
  backButtonText: {
    fontSize: 16,
    color: '#444444',
    textDecorationLine: 'underline',
  },
});
