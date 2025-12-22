import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking, Share } from 'react-native';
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

  // Fake Data for Stores near National Taichung University of Education
  const NEARBY_STORE_DATA = {
    '五桐號': {
      branch: '台中民權店',
      phone: '04 2203 0111',
      address: '403台中市西區民權路173號',
    },
    'M13U': { 
       branch: '台中民權店',
       phone: '04 2229 5000',
       address: '403台中市西區民權路102號',
    }, 
    '大苦': { 
      branch: '台中民權店',
      phone: '04 2221 0666',
      address: '403台中市西區民權路30號',
    },
    'GUIJI': { 
      branch: '台中民權店',
      phone: '04 2225 0505',
      address: '403台中市西區民權路58號',
    },
    '50嵐': {
      branch: '台中教育大學店', 
      phone: '04 2218 3636',
      address: '403台中市西區民權路140號',
    },
    '茶湯會': {
      branch: '台中民權店',
      phone: '04 2221 0000',
      address: '403台中市西區民權路53號',
    },
    '八曜和茶': {
      branch: '台中精誠店',
      phone: '04 2327 0008',
      address: '403台中市西區精誠路29號',
    },
    '得正': {
      branch: '台中勤美店',
      phone: '04 2301 0299',
      address: '403台中市西區美村路一段121號',
    },
  };

  const storeInfo = NEARBY_STORE_DATA[beverage.shop] || {
    branch: '台中教育大學店',
    phone: '04 2218 3000',
    address: '403台中市西區民權路140號'
  };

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

  const handleOpenMap = async () => {
    const query = encodeURIComponent(storeInfo.address);
    const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        console.log("Device cannot open map URL");
      }
    } catch (err) {
      console.error('An error occurred', err);
    }
  };

  const handleShare = async () => {
    try {
      const result = await Share.share({
        message: `我在喝Der測出的本日推薦手搖是「${beverage.name}」！\n\n${beverage.description}\n\n快來測測你今天要喝什麼！\n#HerDer #手搖飲推薦`,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      alert(error.message);
    }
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
            <Text style={styles.storeName}>{beverage.shop}{'\n'}{storeInfo.branch}</Text>
            <View style={styles.storeDetails}>
              <Text style={styles.storePhone}>{storeInfo.phone}</Text>
              <Text style={styles.storeAddress}>{storeInfo.address}</Text>
            </View>
            <TouchableOpacity 
              style={styles.mapButton}
              onPress={handleOpenMap}
            >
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
          <TouchableOpacity onPress={handleShare}>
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
    fontSize: 42,
    fontWeight: '900',
    color: '#000000',
    textAlign: 'left', // Left align
    lineHeight: 52,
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
