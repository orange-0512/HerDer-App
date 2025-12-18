import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Linking, Platform } from 'react-native';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { calculateBeverageId, getBeverageById } from '../data/DailyQuizData';
import { results } from '../data/QuizData';

// Mock Data for Nearby Stores
const MOCK_STORES = [
  {
    id: 1,
    name: '五桐號WooTEA',
    branch: '台中向上店',
    distance: '500m',
    time: '10min',
  },
  {
    id: 2,
    name: '可不可熟成紅茶',
    branch: '台中精誠店',
    distance: '1.2km',
    time: '18min',
  },
  {
    id: 3,
    name: '清心福全',
    branch: '台中美村店',
    distance: '850m',
    time: '12min',
  },
  {
    id: 4,
    name: '麻古茶坊',
    branch: '台中公益店',
    distance: '2.0km',
    time: '25min',
  },
];

export default function HomeScreen({ navigation, dailyAnswers, userPersonality, userName }) {
  const insets = useSafeAreaInsets();
  const [locationName, setLocationName] = useState('Locating...');

  // Determine recommendation content
  let recommendation = null;

  if (dailyAnswers) {
    const beverageId = calculateBeverageId(dailyAnswers);
    const beverage = getBeverageById(beverageId);
    recommendation = {
      name: beverage.name,
      quote: beverage.description
    };
  }

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationName('Permission denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      let reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (reverseGeocode.length > 0) {
        let address = reverseGeocode[0];
        setLocationName(`${address.city || address.region}, ${address.isoCountryCode}`);
      } else {
        setLocationName('Unknown Location');
      }
    })();
  }, []);

  const handleOpenMap = (storeName, branchName) => {
    const query = `${storeName} ${branchName}`;
    const url = Platform.select({
      ios: `maps:0,0?q=${query}`,
      android: `geo:0,0?q=${query}`,
    });
    
    // Fallback to web URL if scheme fails or for universal support
    const webUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Linking.openURL(webUrl);
      }
    });
  };

  const renderDrinkBuddySection = () => {
    if (!dailyAnswers) {
      // Not Found State - User hasn't taken the quiz
      return (
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTagPurple}>
              <Text style={styles.sectionTagText}>今日飲伴</Text>
            </View>
          </View>
          <TouchableOpacity 
            style={styles.buddyCardNotFound}
            onPress={() => navigation.onStartDailyQuiz && navigation.onStartDailyQuiz()}
          >
            <Text style={styles.buddyNotFoundText}>Sorry！飲伴尚未出現</Text>
            <View style={styles.buddyNotFoundButton}>
              <Text style={styles.buddyNotFoundButtonText}>前往呼朋引伴</Text>
            </View>
          </TouchableOpacity>
        </View>
      );
    }

    // Found State - User has taken the quiz (Existing Logic)
    return (
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTagPurple}>
            <Text style={styles.sectionTagText}>今日飲伴</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.buddyCard}
          onPress={() => console.log('Navigate to Drink Buddy Result')}
        >
          <View style={styles.buddyContent}>
            <View style={styles.buddyAvatarPlaceholder} />
            <View style={styles.buddyTextContainer}>
              <Text style={styles.buddyText}>為您推薦</Text>
              <Text style={styles.buddyDrinkName}>User01</Text>
            </View>
          </View>
          <View style={styles.buddyActions}>
            <TouchableOpacity style={styles.sayHiButton}>
              <Text style={styles.sayHiText}>Say Hi</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.viewButton}>
              <Text style={styles.viewText}>View</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>喝Der</Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => navigation.onOpenNotification && navigation.onOpenNotification()}
            >
              <Image source={require('../assets/icon_notification_v2.png')} style={styles.notificationIconImage} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => navigation.onOpenChat && navigation.onOpenChat()}
            >
              <Image source={require('../assets/icon_chat_v3.png')} style={styles.chatIconImage} />
            </TouchableOpacity>
          </View>
        </View>

        {/* User Info */}
        <View style={styles.userInfo}>
          <View style={styles.avatarContainer}>
            {userPersonality && results[userPersonality]?.image ? (
              <View style={[styles.avatarPlaceholder, { backgroundColor: results[userPersonality].backgroundColor, overflow: 'hidden' }]}>
                 <Image source={results[userPersonality].image} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
              </View>
            ) : (
              <View style={styles.avatarPlaceholder}>
                 {userPersonality ? (
                    <Text style={styles.avatarText}>{userPersonality}</Text>
                 ) : null}
              </View>
            )}
          </View>
          <View style={styles.userInfoText}>
            <Text style={styles.userName}>{userName || 'User Name'}</Text>
            <View style={styles.locationBadge}>
              <Text style={styles.locationText}>{locationName}</Text>
            </View>
          </View>
        </View>

        {/* Recommendation Card */}
        <TouchableOpacity 
          style={styles.recommendationCard}
          onPress={() => {
            if (recommendation) {
              navigation.onShowDailyResult && navigation.onShowDailyResult();
            } else {
              navigation.onStartDailyQuiz && navigation.onStartDailyQuiz();
            }
          }}
        >
          <Text style={styles.recommendationLabel}>本日推薦的手搖是——</Text>
          <Text style={styles.recommendationTitle}>
            {recommendation ? recommendation.name : '還沒出現！'}
          </Text>

          {/* Drink Quote Card */}
          <View style={styles.quoteContainer}>
            <View style={styles.quoteTag}>
              <Text style={styles.quoteTagText}>手搖飲語錄</Text>
            </View>
            <View style={styles.quoteCard}>
              <Text style={styles.quoteText}>
                {recommendation 
                  ? recommendation.quote 
                  : '今天還沒有呼朋引伴！所以沒有飲料可以推薦你！'}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Nearby Stores Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTagOrange}>
              <Text style={styles.sectionTagText}>鄰近店家</Text>
            </View>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {MOCK_STORES.map((store) => (
              <View key={store.id} style={styles.storeCard}>
                <View>
                  <Text style={styles.storeName}>{store.name}</Text>
                  <Text style={styles.storeBranch}>{store.branch}</Text>
                </View>
                <View>
                  <View style={styles.storeInfo}>
                    <Text style={styles.storeMeta}>📍 {store.distance}</Text>
                    <Text style={styles.storeMeta}>🕒 {store.time}</Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.mapButton}
                    onPress={() => handleOpenMap(store.name, store.branch)}
                  >
                    <Text style={styles.mapButtonText}>前往地圖</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Daily Drink Buddy Section */}
        {renderDrinkBuddySection()}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={[styles.bottomNav, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <TouchableOpacity style={styles.navItem}>
          <Image source={require('../assets/icon_nav_home.png')} style={styles.navIconImage} />
          <Text style={styles.navLabel}>首頁</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => navigation.onOpenDrinkBuddy && navigation.onOpenDrinkBuddy()}
        >
          <Image source={require('../assets/icon_nav_buddy.png')} style={styles.navIconImage} />
          <Text style={styles.navLabel}>飲伴</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => navigation.onStartDailyQuiz && navigation.onStartDailyQuiz()}
        >
          <Text style={styles.navIcon}>🥤</Text>
          <Text style={styles.navLabel}>呼朋飲伴</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => navigation.onOpenDrinkDiary && navigation.onOpenDrinkDiary()}
        >
          <Image source={require('../assets/icon_nav_diary.png')} style={styles.navIconImage} />
          <Text style={styles.navLabel}>飲料日記</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => navigation.onOpenSettings && navigation.onOpenSettings()}
        >
          <Image source={require('../assets/icon_nav_settings.png')} style={styles.navIconImage} />
          <Text style={styles.navLabel}>設定</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFADE',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#CCCCCC',
    paddingBottom: 15,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 15,
  },
  iconButton: {
    padding: 5,
  },
  notificationIconImage: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },
  chatIconImage: {
    width: 34,
    height: 34,
    resizeMode: 'contain',
  },
  icon: {
    fontSize: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    marginRight: 15,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFE4B5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  avatarText: {
    fontSize: 20,
  },
  userDetails: {
    justifyContent: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 5,
  },
  locationBadge: {
    backgroundColor: '#A89B85',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 15,
  },
  locationText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  recommendationCard: {
    backgroundColor: '#C8EF1E',
    borderRadius: 20,
    padding: 30,
    marginBottom: 30,
    height: 300,
    justifyContent: 'center',
    shadowColor: '#8A38F5',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 5,
  },
  recommendationLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 10,
  },
  recommendationTitle: {
    fontSize: 36,
    fontWeight: '900',
    color: '#000000',
    lineHeight: 45,
    marginBottom: 20,
  },
  quoteContainer: {
    marginTop: 10,
    position: 'relative',
  },
  quoteTag: {
    position: 'absolute',
    top: -15,
    left: 0,
    backgroundColor: '#FF6347',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    zIndex: 1,
  },
  quoteTagText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  quoteCard: {
    backgroundColor: '#F9DCC4',
    borderRadius: 20,
    padding: 20,
    paddingTop: 30,
    shadowColor: '#8A38F5',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 5, // For Android
  },
  quoteText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    lineHeight: 24,
    letterSpacing: 1,
  },
  sectionContainer: {
    marginBottom: 30,
  },
  sectionHeader: {
    marginBottom: 15,
    alignItems: 'flex-start',
  },
  sectionTagOrange: {
    backgroundColor: '#FF6347',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
  },
  sectionTagPurple: {
    backgroundColor: '#8A38F5',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
  },
  sectionTagText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  horizontalScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  storeCard: {
    backgroundColor: '#F5D0B5',
    borderRadius: 20,
    padding: 20,
    marginRight: 15,
    width: 200,
    height: 140,
    justifyContent: 'space-between',
    shadowColor: '#8A38F5',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 5,
  },
  storeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 2,
  },
  storeBranch: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 10,
  },
  storeInfo: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  storeMeta: {
    fontSize: 12,
    color: '#444444',
  },
  mapButton: {
    alignSelf: 'flex-end',
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  mapButtonText: {
    fontSize: 10,
    color: '#000000',
  },
  buddyCard: {
    backgroundColor: '#D0D9FF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#8A38F5',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 5,
  },
  buddyContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  buddyAvatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#444444',
    marginRight: 15,
  },
  buddyTextContainer: {
    flex: 1,
  },
  buddyText: {
    fontSize: 14,
    color: '#000000',
    marginBottom: 4,
  },
  buddyDrinkName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  buddyActions: {
    flexDirection: 'row',
    gap: 15,
  },
  sayHiButton: {
    backgroundColor: '#8CA2F9',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    flex: 2,
    alignItems: 'center',
  },
  sayHiText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  viewButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#8CA2F9',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    flex: 1,
    alignItems: 'center',
  },
  viewText: {
    color: '#8CA2F9',
    fontSize: 14,
    fontWeight: 'bold',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#A89B85',
    paddingVertical: 15,
    paddingBottom: 30,
    justifyContent: 'space-around',
  },
  navItem: {
    alignItems: 'center',
    gap: 4,
  },
  navIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  navIconImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  navLabel: {
    fontSize: 10,
    color: '#FFFFFF',
  },
  buddyCardNotFound: {
    backgroundColor: '#D0D9FF', // Light purple background
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#8A38F5',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 5,
    minHeight: 180,
  },
  buddyNotFoundText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#444444',
    marginBottom: 20,
    letterSpacing: 1,
  },
  buddyNotFoundButton: {
    backgroundColor: '#8CA2F9', // Blue/Purple button
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buddyNotFoundButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
