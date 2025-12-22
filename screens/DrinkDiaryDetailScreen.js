import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Slider from '@react-native-community/slider';

import { supabase } from '../lib/supabase';
// ... other imports ...

export default function DrinkDiaryDetailScreen({ navigation, route, entry: propEntry, onClose, onSave, isOverlay }) {
  const insets = useSafeAreaInsets();
  // Support both navigation params and direct props
  const entry = propEntry || route?.params?.entry || {};

  const sugarLabels = ['無糖', '一分糖', '微糖', '半糖', '多糖', '正常'];
  const iceLabels = ['無冰', '一分冰', '微冰', '半冰', '多冰', '正常'];

  const [name, setName] = useState(entry?.name || '');
  const [date, setDate] = useState(entry?.date || new Date().toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short'
  }).toUpperCase().replace(/\//g, '.'));
  const [description, setDescription] = useState(entry?.description || '');
  const [sugar, setSugar] = useState(typeof entry?.sugarValue !== 'undefined' ? entry.sugarValue : 2); // 0-4
  const [ice, setIce] = useState(typeof entry?.iceValue !== 'undefined' ? entry.iceValue : 2); // 0-4
  const [price, setPrice] = useState(entry?.price?.toString() || '');
  const [store, setStore] = useState(entry?.store || '');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSaveAndClose = async () => {
    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        // Handle unauthenticated case
        console.warn("No session found");
        setLoading(false);
        return;
      }

      const userId = session.user.id;
      const diaryData = {
        drink_name: name || '未命名飲料',
        notes: description,
        sugar_level: sugarLabels[sugar].split('\n')[0],
        ice_level: iceLabels[ice].split('\n')[0],
        price: parseInt(price) || 0,
        store_name: store,
        user_id: userId,
        // We might want to store raw slider values if needed, or parse them back
      };

      let error;
      if (entry.id) {
        // Update
        const { error: updateError } = await supabase
          .from('drink_diaries')
          .update(diaryData)
          .eq('id', entry.id);
        error = updateError;
      } else {
        // Create
        const { error: insertError } = await supabase
          .from('drink_diaries')
          .insert(diaryData);
        error = insertError;
      }

      if (error) {
        console.error('Save failed:', error.message);
      } else {
        if (onSave) {
          onSave(diaryData); // Trigger parent refresh
        } else {
           if (onClose) onClose();
           else if (navigation) navigation.goBack();
        }
      }
    } catch (err) {
      console.error('Exception saving:', err);
    } finally {
      setLoading(false);
    }
  };

  const MOCK_STORES = [
    '50嵐', '可不可熟成紅茶', '清心福全', '麻古茶坊', '迷客夏',
    'CoCo都可', '大苑子', '茶湯會', '一芳水果茶', '春水堂',
    '五桐號', '龜記茗品', '萬波島嶼紅茶', '鶴茶樓', '得正',
    '再睡5分鐘', '約翰紅茶公司', '上宇林', '珍煮丹', '老賴茶棧'
  ];

  const handleStoreChange = (text) => {
    setStore(text);
    if (text.length > 0) {
      const filtered = MOCK_STORES.filter(s => s.includes(text));
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const handleSelectStore = (selectedStore) => {
    setStore(selectedStore);
    setSuggestions([]);
  };

  const handleBack = () => {
    if (onClose) onClose();
    else if (navigation && navigation.goBack) navigation.goBack();
  };

  return (
    <View style={[
      styles.container, 
      { paddingTop: isOverlay ? 20 : insets.top, paddingBottom: insets.bottom },
      isOverlay && styles.overlayContainer
    ]}>
      {/* Header - Only show if not overlay */}
      {!isOverlay && (
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Text style={styles.backButtonText}>{'<'}</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>飲料日記</Text>
            <Text style={styles.headerSubtitle}>喝過什麼記起來！</Text>
          </View>
        </View>
      )}

      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={isOverlay ? styles.overlayCard : styles.card}>
          {/* Name and Date */}
          <View style={styles.inputGroup}>
            <TextInput
              style={styles.nameInput}
              value={name}
              onChangeText={setName}
              placeholder="飲料名稱"
              placeholderTextColor="#888888"
            />
            <Text style={styles.dateText}>{date}</Text>
            <View style={styles.divider} />
          </View>

          {/* Description */}
          <View style={styles.descriptionContainer}>
            <TextInput
              style={styles.descriptionInput}
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
              placeholder="這杯喝起來怎麼樣..."
              placeholderTextColor="#888888"
            />
          </View>

          {/* Sugar Slider */}
          <View style={styles.sliderContainer}>
            <Text style={styles.sliderLabel}>甜度</Text>
            <View style={styles.sliderWrapper}>
               <Slider
                style={{width: '100%', height: 40}}
                minimumValue={0}
                maximumValue={5}
                step={1}
                value={sugar}
                onValueChange={setSugar}
                minimumTrackTintColor="#333333"
                maximumTrackTintColor="#333333"
                thumbTintColor="#FFFFFF"
              />
              <View style={styles.sliderLabels}>
                {sugarLabels.map((label, index) => (
                  <Text key={index} style={[styles.sliderText, index === sugar && styles.sliderTextSelected]}>
                    {label === '微糖' ? '微糖\n(三分)' : label}
                  </Text>
                ))}
              </View>
            </View>
          </View>

          {/* Ice Slider */}
          <View style={styles.sliderContainer}>
            <Text style={styles.sliderLabel}>冰量</Text>
            <View style={styles.sliderWrapper}>
               <Slider
                style={{width: '100%', height: 40}}
                minimumValue={0}
                maximumValue={5}
                step={1}
                value={ice}
                onValueChange={setIce}
                minimumTrackTintColor="#333333"
                maximumTrackTintColor="#333333"
                thumbTintColor="#FFFFFF"
              />
              <View style={styles.sliderLabels}>
                {iceLabels.map((label, index) => (
                  <Text key={index} style={[styles.sliderText, index === ice && styles.sliderTextSelected]}>
                    {label === '微糖' ? '微糖\n(三分)' : label === '微冰' ? '微冰\n(三分)' : label}
                  </Text>
                ))}
              </View>
            </View>
          </View>

          {/* Price */}
          <View style={styles.rowInputContainer}>
            <Text style={styles.rowLabel}>價格</Text>
            <View style={styles.priceInputWrapper}>
              <TextInput
                style={styles.priceInput}
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
                placeholder="NT. 50"
              />
            </View>
            <Text style={styles.unitText}>元</Text>
          </View>

          {/* Store */}
          <View style={styles.rowInputContainer}>
            <Text style={styles.rowLabel}>店家</Text>
            <View style={{ flex: 1 }}>
              <View style={styles.storeInputWrapper}>
                <TextInput
                  style={styles.storeInput}
                  value={store}
                  onChangeText={handleStoreChange}
                  placeholder="輸入店家名稱"
                />
              </View>
              {suggestions.length > 0 && (
                <View style={styles.suggestionsContainer}>
                  {suggestions.map((item, index) => (
                    <TouchableOpacity 
                      key={index} 
                      style={styles.suggestionItem}
                      onPress={() => handleSelectStore(item)}
                    >
                      <Text style={styles.suggestionText}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </View>

          {/* Done Button */}
          <TouchableOpacity style={styles.doneButton} onPress={handleSaveAndClose}>
            <Text style={styles.doneButtonText}>完成</Text>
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
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginBottom: 10,
  },
  backButton: {
    padding: 10,
    marginRight: 10,
  },
  backButtonText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000000',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#333333',
    marginTop: 2,
    letterSpacing: 1,
  },
  contentContainer: {
    padding: 20,
  },
  overlayContainer: {
    backgroundColor: '#C8EF1E',
  },
  card: {
    backgroundColor: '#C8EF1E', // Lime Green
    borderRadius: 30,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  overlayCard: {
    backgroundColor: 'transparent',
    padding: 10,
  },
  inputGroup: {
    marginBottom: 20,
  },
  nameInput: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },
  dateText: {
    fontSize: 14,
    color: '#555555',
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#555555',
    width: '100%',
  },
  descriptionContainer: {
    backgroundColor: '#E8F5C8', // Light lime/beige
    borderRadius: 20,
    padding: 15,
    height: 150,
    marginBottom: 20,
  },
  descriptionInput: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
    height: '100%',
  },
  sliderContainer: {
    marginBottom: 20,
  },
  sliderLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },
  sliderWrapper: {
    paddingHorizontal: 10,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  sliderText: {
    fontSize: 12,
    color: '#555555',
    textAlign: 'center',
    width: 40,
  },
  sliderTextSelected: {
    fontWeight: 'bold',
    color: '#000000',
  },
  rowInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  rowLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    width: 60,
  },
  priceInputWrapper: {
    backgroundColor: '#E8F5C8',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
    flex: 1,
    marginRight: 10,
  },
  priceInput: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
  },
  unitText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
  },
  storeInputWrapper: {
    backgroundColor: '#E8F5C8',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
    flex: 1,
  },
  storeInput: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  suggestionsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginTop: 5,
    padding: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  suggestionItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  suggestionText: {
    fontSize: 16,
    color: '#333333',
  },
  doneButton: {
    backgroundColor: '#333333', // Dark gray/black
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
});
