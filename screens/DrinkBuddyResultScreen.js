import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DrinkBuddyResultScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  // Mock data if not passed or null
  const params = route.params || {};
  const buddy = params.buddy || { 
    name: 'User Name',
    personalityType: 'A人格',
    traits: ['#人格特質', '#人格特質'],
    bio: '你好 : )',
    avatarColor: '#444444'
  };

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
            <Text style={styles.cardTagText}>飲伴の人格</Text>
          </View>
          <View style={styles.card}>
            <View style={[styles.avatar, { backgroundColor: buddy.avatarColor || '#444444' }]} />
            <Text style={styles.personalityType}>{buddy.personalityType}</Text>
            <View style={styles.traitsContainer}>
              {buddy.traits.map((trait, index) => (
                <Text key={index} style={styles.traitText}>{trait}</Text>
              ))}
            </View>
          </View>
        </View>

        {/* Bio Card */}
        <View style={styles.cardContainer}>
          <View style={styles.cardTag}>
            <Text style={styles.cardTagText}>飲伴の自我介紹</Text>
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
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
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
