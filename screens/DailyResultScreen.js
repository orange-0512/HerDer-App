import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { calculateBeverageId, getBeverageById } from '../data/DailyQuizData';
import { supabase } from '../lib/supabase';
import { useEffect } from 'react';

export default function DailyResultScreen({ navigation, route, isQuickExperience }) {
  const insets = useSafeAreaInsets();
  const { answers } = route.params;
  
  // 計算飲品ID
  const beverageId = calculateBeverageId(answers);
  const beverage = getBeverageById(beverageId);

  useEffect(() => {
    const saveResult = async () => {
      if (isQuickExperience) return;

      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        // Save today's result to profile
        // Assumes column 'todays_beverage_id' exists (int8 or text)
        const { error } = await supabase
          .from('profiles')
          .update({ 
            todays_beverage_id: beverageId,
            updated_at: new Date()
          })
          .eq('id', session.user.id);
          
        if (error) {
          console.warn('Failed to save daily result. Check if todays_beverage_id column exists in profiles.', error);
        }
      }
    };
    saveResult();
  }, [beverageId, isQuickExperience]);

  const handleBackToHome = () => {
    navigation.popToTop();
  };

  const handleRetake = () => {
    navigation.replace('DailyQuiz');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <ScrollView 
        style={styles.content} 
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.headerLabel}>本日推薦的手搖是——</Text>
          <Text style={styles.headerTitle}>{beverage.name}</Text>
        </View>

        {/* Quote Card */}
        <View style={styles.quoteContainer}>
          <View style={styles.quoteTag}>
            <Text style={styles.quoteTagText}>手搖飲語錄</Text>
          </View>
          <View style={styles.quoteCard}>
            <Text style={styles.quoteText}>{beverage.description}</Text>
          </View>
        </View>

        {/* Store Card */}
        <View style={styles.storeContainer}>
          <View style={styles.storeTag}>
            <Text style={styles.storeTagText}>距離你最近的店家</Text>
          </View>
          <View style={styles.storeCard}>
            <Text style={styles.storeName}>{beverage.shop} WooTEA{'\n'}台中向上店</Text>
            <View style={styles.storeDetails}>
              <Text style={styles.storePhone}>0423016717</Text>
              <Text style={styles.storeAddress}>403臺中市西區向上路一段223號1樓</Text>
            </View>
            <TouchableOpacity style={styles.mapButton}>
              <Text style={styles.mapButtonText}>前往地圖</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Main Action Button */}
        {!isQuickExperience && (
          <TouchableOpacity 
            style={styles.buddyButton}
            onPress={() => navigation.navigate('DrinkBuddyResult')}
          >
            <Text style={styles.buddyButtonText}>看看今日飲伴 {'->'}</Text>
          </TouchableOpacity>
        )}

        {/* Secondary Actions */}
        <View style={styles.secondaryActions}>
          <TouchableOpacity onPress={() => {/* TODO: Share */}}>
            <Text style={styles.secondaryActionText}>分享至社群</Text>
          </TouchableOpacity>
          <Text style={styles.separator}>|</Text>
          <TouchableOpacity onPress={handleRetake}>
            <Text style={styles.secondaryActionText}>再測一次</Text>
          </TouchableOpacity>
          <Text style={styles.separator}>|</Text>
          <TouchableOpacity onPress={handleBackToHome}>
            <Text style={styles.secondaryActionText}>回到首頁</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C8EF1E', // Lime Green Background
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 30,
    paddingTop: 60,
    alignItems: 'center',
  },
  header: {
    alignItems: 'flex-start', // Left align
    width: '100%', // Ensure full width for left alignment
    marginBottom: 40,
  },
  headerLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 10,
    letterSpacing: 1,
  },
  headerTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: '#000000',
    textAlign: 'left', // Left align
    lineHeight: 60,
  },
  quoteContainer: {
    width: '100%',
    marginBottom: 40,
    position: 'relative',
  },
  quoteTag: {
    position: 'absolute',
    top: -15,
    left: 0,
    backgroundColor: '#FF6347',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    zIndex: 1,
  },
  quoteTagText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  quoteCard: {
    backgroundColor: '#F9DCC4',
    borderRadius: 20,
    padding: 24, // Reduced from 30
    paddingTop: 40,
    width: '100%',
    shadowColor: '#8A38F5',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 5,
  },
  quoteText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    lineHeight: 28,
    letterSpacing: 1,
  },
  storeContainer: {
    width: '100%',
    marginBottom: 50,
    position: 'relative',
  },
  storeTag: {
    position: 'absolute',
    top: -15,
    left: 0,
    backgroundColor: '#FF6347',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    zIndex: 1,
  },
  storeTagText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  storeCard: {
    backgroundColor: '#F9DCC4',
    borderRadius: 20,
    padding: 24, // Reduced from 30
    paddingTop: 50,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#8A38F5',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 5,
  },
  storeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 32,
  },
  storeDetails: {
    alignItems: 'center',
    marginBottom: 20,
  },
  storePhone: {
    fontSize: 16,
    color: '#000000',
    marginBottom: 5,
    letterSpacing: 1,
  },
  storeAddress: {
    fontSize: 14,
    color: '#000000',
    textAlign: 'center',
    letterSpacing: 1,
  },
  mapButton: {
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: 'transparent',
  },
  mapButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
  },
  buddyButton: {
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 30,
    paddingHorizontal: 27, // Reduced from 30 (10%)
    paddingVertical: 10, // Reduced from 12
    marginBottom: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  buddyButtonText: {
    fontSize: 15, // Reduced from 16
    fontWeight: 'bold',
    color: '#000000',
    letterSpacing: 1,
  },
  secondaryActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginBottom: 20,
  },
  secondaryActionText: {
    fontSize: 14,
    color: '#444444',
    textDecorationLine: 'underline',
  },
  separator: {
    fontSize: 14,
    color: '#444444',
  },
});
