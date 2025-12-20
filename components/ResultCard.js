import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { results } from '../data/QuizData';

export default function ResultCard({ result, onRestart }) {
  const { 
    beverage, 
    title, 
    description,
    image,
    backgroundColor,
    cardColor,
    textColor,
    compatible, 
    incompatible 
  } = result;

  const getAvatarByName = (name) => {
    const match = Object.values(results).find(r => r.beverage === name);
    return match ? match.avatar : null;
  };

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor }]} 
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header Section - 人格大集合 */}
      <View style={styles.headerSection}>
        <Text style={[styles.subTitle, { color: textColor }]}>
          你的飲料人格是——
        </Text>
        <Text style={[styles.beverageName, { color: textColor }]}>
          {beverage}
        </Text>
      </View>

      {/* Character Image */}
      <Image 
        source={image} 
        style={styles.characterImage} 
        resizeMode="contain"
      />

      {/* Traits Card - 人格特質說明 */}
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <Text style={[styles.cardTitle, { color: textColor }]}>
          {title}
        </Text>
        <Text style={[styles.cardDescription, { color: textColor }]}>
          {description}
        </Text>
      </View>

      {/* Stats Card - 能力值說明 */}
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <View style={styles.statsContainer}>
          {/* Cup Chart Placeholder */}
          <View style={styles.cupPlaceholder}>
            <Text style={styles.cupText}>杯子圖</Text>
          </View>
          <View style={styles.statsTextContainer}>
            <Text style={[styles.statsText, { color: textColor }]}>
              對流程、標準、正確性要求高。{'\n'}
              自動承擔任務，是可靠穩固的存在。{'\n'}
              面對變動時需要時間調整。
            </Text>
            <View style={styles.hashtagContainer}>
              <Text style={[styles.hashtag, { color: textColor }]}>#人格特質</Text>
              <Text style={[styles.hashtag, { color: textColor }]}>#人格特質</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Compatibility Section - 合拍/不合拍對象 */}
      <View style={styles.compatibilitySection}>
        {/* Compatible Card */}
        <View style={styles.compatibilityCard}>
          <View style={[styles.compatibilityPill, { backgroundColor: '#FF7043' }]}>
            <Text style={styles.pillText}>你們的口味很合拍</Text>
          </View>
          <View style={styles.drinksRow}>
            {compatible.map((drink, index) => (
              <View key={index} style={styles.drinkItem}>
                <Image 
                  source={getAvatarByName(drink.name)} 
                  style={styles.avatarCircle} 
                  resizeMode="cover"
                />
                <Text style={[styles.drinkName, { color: textColor }]}>
                  {drink.name}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Incompatible Card */}
        <View style={styles.compatibilityCard}>
          <View style={[styles.compatibilityPill, { backgroundColor: '#9575CD' }]}>
            <Text style={styles.pillText}>建議不要一起喝手搖</Text>
          </View>
          <View style={styles.drinksRow}>
            {incompatible.map((drink, index) => (
              <View key={index} style={styles.drinkItem}>
                <Image 
                  source={getAvatarByName(drink.name)} 
                  style={styles.avatarCircle} 
                  resizeMode="cover"
                />
                <Text style={[styles.drinkName, { color: textColor }]}>
                  {drink.name}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Share Button */}
      <TouchableOpacity 
        style={[styles.shareButton, { borderColor: textColor }]}
        onPress={onRestart}
      >
        <Text style={[styles.shareButtonText, { color: textColor }]}>
          分享至社群
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 30,
    paddingTop: 80,
    paddingBottom: 80,
  },
  headerSection: {
    paddingHorizontal: 0,
    marginBottom: 18,
  },
  subTitle: {
    // 次要標題文字
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 25,
    letterSpacing: 1,
  },
  beverageName: {
    // 大標題文字
    fontSize: 40,
    fontWeight: '900',
    lineHeight: 50,
    letterSpacing: 2,
  },
  characterImage: {
    width: '100%',
    height: 140,
    marginBottom: 20,
  },
  card: {
    width: '100%',
    borderRadius: 20,
    padding: 24, // Increased padding
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  cardTitle: {
    // 內文
    fontSize: 18, // Slightly larger
    fontWeight: 'bold',
    lineHeight: 28,
    letterSpacing: 2,
    marginBottom: 12,
  },
  cardDescription: {
    // 大內文
    fontSize: 15, // Slightly larger
    fontWeight: '600',
    lineHeight: 22,
    letterSpacing: 1.5,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12, // Reduced gap
    alignItems: 'center',
  },
  cupPlaceholder: {
    width: 80,
    height: 110,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#666',
  },
  cupText: {
    fontSize: 12,
    color: '#666',
  },
  statsTextContainer: {
    flex: 1,
    gap: 8,
  },
  statsText: {
    // 選項文字
    fontSize: 11, // Reduced font size
    lineHeight: 16,
    letterSpacing: 0.5, // Reduced letter spacing
  },
  hashtagContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  hashtag: {
    // 選項文字
    fontSize: 12,
    lineHeight: 15,
    letterSpacing: 1,
    opacity: 0.7,
  },
  compatibilitySection: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15, // Reduced from 25 to move button up
  },
  compatibilityCard: {
    flex: 1,
    height: 135,
    backgroundColor: '#FFE8E0',
    borderRadius: 20,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    justifyContent: 'space-between',
  },
  compatibilityPill: {
    position: 'absolute',
    top: 0,
    left: 0,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 12,
    zIndex: 1,
  },
  pillText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: 'bold',
    lineHeight: 14,
    letterSpacing: 1,
  },
  drinksRow: {
    flexDirection: 'row',
    marginTop: 30,
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    flex: 1,
  },
  drinkItem: {
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: '#fff',
  },
  drinkName: {
    // 選項文字
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 14,
    letterSpacing: 0.5,
    width: 70,
  },
  shareButton: {
    alignSelf: 'center',
    paddingHorizontal: 20, // Reduced from 24
    paddingVertical: 10, // Reduced from 12
    borderRadius: 360,
    borderWidth: 1.5,
    marginBottom: 20,
  },
  shareButtonText: {
    // 選項文字
    fontSize: 13, // Reduced from 14
    fontWeight: '600',
    lineHeight: 18,
    letterSpacing: 1.5,
  },
});
