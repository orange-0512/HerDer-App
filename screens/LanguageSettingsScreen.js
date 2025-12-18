import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function LanguageSettingsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [selectedLanguage, setSelectedLanguage] = useState('zh-TW'); // Default Traditional Chinese

  const languages = [
    { code: 'zh-TW', label: '繁體中文' },
    { code: 'zh-CN', label: '簡體中文' },
    { code: 'en', label: 'English' },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>語言設定</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.languageCard}>
          {languages.map((lang) => (
            <TouchableOpacity 
              key={lang.code} 
              style={styles.languageOption}
              onPress={() => setSelectedLanguage(lang.code)}
            >
              <Text style={[
                styles.languageText, 
                selectedLanguage === lang.code && styles.selectedLanguageText
              ]}>
                {lang.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFADE',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  contentContainer: {
    padding: 20,
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center', // Center vertically as shown in design
  },
  languageCard: {
    backgroundColor: '#C8EF1E', // Lime Green
    borderRadius: 30,
    padding: 40,
    width: '100%',
    alignItems: 'center',
    gap: 30, // Spacing between options
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
    minHeight: 300, // Make it large like the design
    justifyContent: 'center',
  },
  languageOption: {
    paddingVertical: 10,
  },
  languageText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    letterSpacing: 1,
  },
  selectedLanguageText: {
    // Add specific style for selected item if needed, e.g., underline or different color
    // For now, design doesn't show selection state clearly, assuming bold black is default
  },
});
