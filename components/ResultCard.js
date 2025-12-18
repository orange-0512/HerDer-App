import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function ResultCard({ result, onRestart }) {
  const { 
    beverage, 
    title, 
    description,
    backgroundColor,
    cardColor,
    textColor,
    compatible, 
    incompatible 
  } = result;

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

      {/* Image Placeholder - Rectangle 24 */}
      <View style={styles.imagePlaceholder} />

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
                <View style={[styles.colorCircle, { backgroundColor: drink.color }]} />
                <Text style={[styles.drinkName, { color: textColor }]} numberOfLines={2}>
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
                <View style={[styles.colorCircle, { backgroundColor: drink.color }]} />
                <Text style={[styles.drinkName, { color: textColor }]} numberOfLines={2}>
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
  imagePlaceholder: {
    width: '100%',
    height: 140,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 10,
    marginBottom: 18,
  },
  card: {
    width: '100%',
    borderRadius: 20,
    padding: 20,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  cardTitle: {
    // 內文
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 25,
    letterSpacing: 2,
    marginBottom: 10,
  },
  cardDescription: {
    // 大內文
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 17.5,
    letterSpacing: 2,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  cupPlaceholder: {
    width: 60,
    height: 80,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cupText: {
    fontSize: 10,
    color: '#666',
  },
  statsTextContainer: {
    flex: 1,
    gap: 10,
  },
  statsText: {
    // 選項文字
    fontSize: 12,
    lineHeight: 15,
    letterSpacing: 1,
  },
  hashtagContainer: {
    flexDirection: 'row',
    gap: 5,
    marginTop: 5,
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
    marginBottom: 18,
  },
  compatibilityCard: {
    flex: 1,
    height: 130,
    backgroundColor: '#FFE8E0',
    borderRadius: 20,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  compatibilityPill: {
    position: 'absolute',
    top: 0,
    left: 0,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 10,
  },
  pillText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: 'bold',
    lineHeight: 12,
    letterSpacing: 1,
  },
  drinksRow: {
    flexDirection: 'row',
    marginTop: 35,
    justifyContent: 'space-around',
    alignItems: 'center',
    flex: 1,
  },
  drinkItem: {
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  colorCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  drinkName: {
    // 選項文字
    fontSize: 10,
    fontWeight: 'normal',
    textAlign: 'center',
    lineHeight: 12,
    letterSpacing: 1,
  },
  shareButton: {
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 360,
    borderWidth: 1,
  },
  shareButtonText: {
    // 選項文字
    fontSize: 12,
    fontWeight: 'normal',
    lineHeight: 15,
    letterSpacing: 1,
  },
});
