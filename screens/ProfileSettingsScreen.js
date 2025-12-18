import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { results } from '../data/QuizData';

export default function ProfileSettingsScreen({ navigation, userName, userBio, userPersonality, onUpdateName, onUpdateBio }) {
  const insets = useSafeAreaInsets();
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [tempName, setTempName] = useState(userName);
  const [tempBio, setTempBio] = useState(userBio);

  const handleSaveName = () => {
    onUpdateName(tempName);
    setIsEditingName(false);
  };

  const handleSaveBio = () => {
    onUpdateBio(tempBio);
    setIsEditingBio(false);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>個人資料設定</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Avatar Card */}
        <View style={styles.avatarCard}>
          <View style={styles.avatarPlaceholder}>
             <Text style={styles.avatarText}>•_•</Text>
             {/* Ruler Icon Placeholder */}
             <View style={styles.rulerIcon} />
          </View>
        </View>

        {/* User Name */}
        {isEditingName ? (
          <TextInput
            style={[styles.userNameInput, styles.userName]}
            value={tempName}
            onChangeText={setTempName}
            onBlur={handleSaveName}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleSaveName}
          />
        ) : (
          <TouchableOpacity onPress={() => { setTempName(userName); setIsEditingName(true); }}>
            <Text style={styles.userName}>{userName || 'User Name'}</Text>
          </TouchableOpacity>
        )}
        <View style={styles.underline} />

        {/* Bio Section */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoLabel}>個人簡介</Text>
          {isEditingBio ? (
            <View>
              <TextInput
                style={[styles.infoTextInput, styles.infoText]}
                value={tempBio}
                onChangeText={setTempBio}
                onBlur={handleSaveBio}
                autoFocus
                multiline
                textAlignVertical="top"
              />
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveBio}>
                <Text style={styles.saveButtonText}>完成</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity onPress={() => { setTempBio(userBio); setIsEditingBio(true); }}>
              <Text style={styles.infoText}>
                {userBio || '關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我關於我'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Favorite Drink Section */}
        <View style={styles.drinkContainer}>
          <Text style={styles.drinkName}>
            {userPersonality && results[userPersonality] ? results[userPersonality].beverage : '尚未測驗'}
          </Text>
          <TouchableOpacity style={styles.retakeButton} onPress={() => navigation.navigate('Quiz')}>
            <Text style={styles.retakeButtonText}>重新測驗</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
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
  },
  avatarCard: {
    backgroundColor: '#F9DCC4', // Light orange card bg
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarPlaceholder: {
    width: 200,
    height: 250, // Rectangular portrait
    backgroundColor: '#FFE4B5',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100, // Make it look like the character
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  avatarText: {
    fontSize: 60,
    color: '#5A4033',
  },
  rulerIcon: {
    position: 'absolute',
    left: 20,
    bottom: 80,
    width: 20,
    height: 60,
    backgroundColor: '#A89B85',
    borderRadius: 5,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginTop: 10,
    letterSpacing: 1,
    textAlign: 'center',
  },
  userNameInput: {
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    paddingBottom: 2,
    minWidth: 150,
  },
  underline: {
    width: 150,
    height: 2,
    backgroundColor: '#000000',
    marginTop: 5,
    marginBottom: 30,
  },
  infoContainer: {
    backgroundColor: '#C8EF1E', // Lime Green
    borderRadius: 30,
    padding: 30,
    width: '100%',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  infoLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 10,
    letterSpacing: 1,
  },
  infoText: {
    fontSize: 16,
    color: '#000000',
    lineHeight: 24,
    letterSpacing: 1,
  },
  infoTextInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  drinkContainer: {
    backgroundColor: '#C8EF1E', // Lime Green
    borderRadius: 30,
    padding: 30,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
    marginBottom: 50,
  },
  drinkName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 15,
    letterSpacing: 1,
  },
  retakeButton: {
    backgroundColor: '#8B5E3C', // Brown button
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  retakeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  saveButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#8B5E3C',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    marginTop: 10,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
