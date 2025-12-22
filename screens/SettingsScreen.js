import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { supabase } from '../lib/supabase';
import { results } from '../data/QuizData';

export default function SettingsScreen({ navigation, userName, userPersonality }) {
  const insets = useSafeAreaInsets();

  const menuItems = [
    { id: 'profile', label: '個人資料', screen: 'ProfileSettings' },
    { id: 'language', label: '語言', screen: 'LanguageSettings' },
    { id: 'privacy', label: '隱私條款', screen: 'PrivacyPolicy' },
    { id: 'agreement', label: '用戶協議', screen: 'UserAgreement' },
  ];

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Logout failed:', error.message);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* User Avatar & Name */}
        <View style={styles.userInfo}>
          <View style={styles.avatarContainer}>
             {/* Avatar Display */}
             <View style={[styles.avatarPlaceholder, { 
                  backgroundColor: (userPersonality && results[userPersonality]?.backgroundColor) || '#FFE4B5', 
                  overflow: 'hidden',
                  borderWidth: 0
             }]}>
                <Image 
                  source={(userPersonality && results[userPersonality]?.avatar) || require('../assets/avatar_defult.png')} 
                  style={{ width: '100%', height: '100%', resizeMode: 'cover' }} 
                />
             </View>
          </View>
          <Text style={styles.userName}>{userName || 'User Name'}</Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.menuItem}
              onPress={() => navigation.navigate(item.screen)}
            >
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuArrow}>{'>'}</Text>
            </TouchableOpacity>
          ))}

          {/* Logout Button */}
          <TouchableOpacity 
            style={[styles.menuItem, styles.logoutButton]}
            onPress={handleLogout}
          >
            <Text style={[styles.menuLabel, styles.logoutButtonText]}>登出</Text>
          </TouchableOpacity>

          {/* About Info */}
          <View style={styles.aboutContainer}>
            <View style={styles.divider} />
            <Text style={styles.aboutTitle}>關於</Text>
            <Text style={styles.aboutText}>版本 1.0.0</Text>
            <View style={{ height: 10 }} />
            <Text style={styles.aboutText}>© 2025 喝Der HERDER</Text>
            <Text style={styles.aboutText}>Creative Commons Attribution 4.0</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation (Placeholder - should be handled by App.js or a shared layout) */}
      <View style={styles.bottomNavPlaceholder}>
          <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
            <Image source={require('../assets/icon_nav_home.png')} style={styles.navIconImage} />
            <Text style={styles.navLabel}>首頁</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Image source={require('../assets/icon_nav_buddy.png')} style={styles.navIconImage} />
            <Text style={styles.navLabel}>飲伴</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
             <Text style={styles.navIcon}>🥤</Text>
             <Text style={styles.navLabel}>呼朋飲伴</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('DrinkDiary')}>
            <Image source={require('../assets/icon_nav_diary.png')} style={styles.navIconImage} />
            <Text style={styles.navLabel}>飲料日記</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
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
  contentContainer: {
    padding: 20,
    alignItems: 'center',
    paddingTop: 60,
  },
  userInfo: {
    alignItems: 'center',
    marginBottom: 50,
  },
  avatarContainer: {
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFE4B5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  avatarText: {
    fontSize: 40,
    color: '#5A4033',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    letterSpacing: 1,
  },
  menuContainer: {
    width: '100%',
    gap: 20,
  },
  menuItem: {
    backgroundColor: '#C8EF1E',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  menuLabel: {
    fontSize: 16,
    color: '#000000',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  menuArrow: {
    fontSize: 20,
    color: '#000000',
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: '#333333',
    marginTop: 20,
    justifyContent: 'center',
  },
  logoutButtonText: {
    color: '#FFFFFF',
  },
  bottomNavPlaceholder: {
    flexDirection: 'row',
    backgroundColor: '#A89B85',
    paddingVertical: 15,
    paddingBottom: 30,
    justifyContent: 'space-around',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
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
  aboutContainer: {
    marginTop: 30,
    alignItems: 'center',
    paddingBottom: 20,
    width: '100%',
  },
  divider: {
    height: 1,
    width: '80%',
    backgroundColor: '#CCCCCC',
    marginBottom: 20,
  },
  aboutTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666666',
    marginBottom: 5,
  },
  aboutText: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 3,
  },
});
