import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function IntroScreen({ onStart }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>歡迎來到 HerDer</Text>
        <Text style={styles.subtitle}>喝der - 找到屬於你的飲料人格</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 人格測驗</Text>
          <Text style={styles.sectionText}>
            透過 10 道精心設計的問題，深入了解你的個性特質，為你配對最適合的飲料人格。
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>☕ 每日推薦</Text>
          <Text style={styles.sectionText}>
            每天回答 4 道簡單問題，系統會根據你的心情和狀態，從 81 種飲品中推薦最適合今天的你！
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 專屬體驗</Text>
          <Text style={styles.sectionText}>
            記錄你的飲料人格歷程，探索不同的自己，找到每一刻最契合的飲品。
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.startButton} onPress={onStart}>
        <Text style={styles.startButtonText}>開始測驗</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contentContainer: {
    padding: 30,
    paddingTop: 80,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    // 大標題文字
    fontSize: 40,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 10,
    lineHeight: 50,
    letterSpacing: 2,
    textAlign: 'center',
  },
  subtitle: {
    // 次要標題文字
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666666',
    lineHeight: 25,
    letterSpacing: 1,
    textAlign: 'center',
  },
  content: {
    marginBottom: 40,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    // 內文
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 10,
    lineHeight: 25,
    letterSpacing: 2,
  },
  sectionText: {
    // 大內文
    fontSize: 14,
    fontWeight: '600',
    color: '#444444',
    lineHeight: 17.5,
    letterSpacing: 2,
  },
  startButton: {
    backgroundColor: '#8FA3D1',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    alignSelf: 'center',
    minWidth: 200,
    alignItems: 'center',
  },
  startButtonText: {
    // 內文
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    lineHeight: 25,
    letterSpacing: 2,
  },
});
