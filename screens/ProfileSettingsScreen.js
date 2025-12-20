import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { supabase } from '../lib/supabase';
import { results } from '../data/QuizData';

export default function ProfileSettingsScreen({ navigation, userName: propName, userBio: propBio, userPersonality: propPersonality, onUpdateName, onUpdateBio }) {
  const insets = useSafeAreaInsets();
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingBio, setIsEditingBio] = useState(false);

  // Local state initialized with props, but will be updated from DB
  const [tempName, setTempName] = useState(propName);
  const [tempBio, setTempBio] = useState(propBio);
  
  // Also track database state to display if props are stale
  const [dbProfile, setDbProfile] = useState(null);

  const displayPersonality = dbProfile?.personality_type || propPersonality;
  const displayName = dbProfile?.username || propName;
  const displayBio = dbProfile?.bio || propBio;

  // Fetch profile on mount
  React.useEffect(() => {
    const fetchProfile = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        
        if (data) {
          setDbProfile(data);
          setTempName(data.username);
          setTempBio(data.bio);
          // Sync up to parent if needed
          if (onUpdateName && data.username !== propName) onUpdateName(data.username);
          if (onUpdateBio && data.bio !== propBio) onUpdateBio(data.bio);
        }
      }
    };
    fetchProfile();
  }, []);

  const updateProfileField = async (field, value) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { error } = await supabase
          .from('profiles')
          .update({ [field]: value, updated_at: new Date() })
          .eq('id', session.user.id);

        if (error) throw error;
      }
    } catch (error) {
      console.error(`Failed to update ${field}:`, error);
      // Optionally show alert
    }
  };

  const handleSaveName = () => {
    if (tempName !== displayName) {
      updateProfileField('username', tempName);
      if (onUpdateName) onUpdateName(tempName);
      setDbProfile(prev => ({ ...prev, username: tempName }));
    }
    setIsEditingName(false);
  };

  const handleSaveBio = () => {
    if (tempBio !== displayBio) {
      updateProfileField('bio', tempBio);
      if (onUpdateBio) onUpdateBio(tempBio);
      setDbProfile(prev => ({ ...prev, bio: tempBio }));
    }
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
          {displayPersonality && results[displayPersonality]?.image ? (
            <View style={[styles.avatarPlaceholder, { overflow: 'visible' }]}>
              <Image source={results[displayPersonality].image} style={{ width: '100%', height: '100%', resizeMode: 'contain' }} />
            </View>
          ) : (
            <View style={styles.avatarPlaceholder}>
               <Text style={styles.avatarText}>•_•</Text>
               {/* Ruler Icon Placeholder */}
               <View style={styles.rulerIcon} />
            </View>
          )}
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
          <TouchableOpacity onPress={() => { setTempName(displayName); setIsEditingName(true); }}>
            <Text style={styles.userName}>{displayName || 'User Name'}</Text>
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
            <TouchableOpacity onPress={() => { setTempBio(displayBio); setIsEditingBio(true); }}>
              <Text style={styles.infoText}>
                {displayBio || '點擊輸入個人簡介...'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Favorite Drink Section */}
        <View style={styles.drinkContainer}>
          <Text style={styles.drinkName}>
            {displayPersonality && results[displayPersonality] ? results[displayPersonality].beverage : '尚未測驗'}
          </Text>
          <View style={styles.buttonRow}>
            {displayPersonality && (
              <TouchableOpacity 
                style={styles.viewButton} 
                onPress={() => navigation.navigate('Result', { resultType: displayPersonality })}
              >
                <Text style={styles.viewButtonText}>查看</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.retakeButton} onPress={() => navigation.navigate('Quiz')}>
              <Text style={styles.retakeButtonText}>重新測驗</Text>
            </TouchableOpacity>
          </View>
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
    paddingTop: 20, // Reduced from 60 to 20
  },
  avatarCard: {
    marginBottom: 20,
    alignItems: 'center',
    marginTop: 20,
  },
  avatarPlaceholder: {
    width: 200, // Fixed width container
    height: 200, // Fixed height container
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'visible',
    marginBottom: 10,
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
    zIndex: 1, // Ensure text is above overlaying elements if any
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
    marginBottom: 20, // Reduced from 30 to 20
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
  buttonRow: {
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
  },
  viewButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#8B5E3C', // Brown outline
    backgroundColor: 'transparent',
  },
  viewButtonText: {
    color: '#8B5E3C', // Brown text
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  retakeButton: {
    backgroundColor: '#8B5E3C', // Brown button
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 2, // Match border width for alignment
    borderColor: '#8B5E3C',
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
