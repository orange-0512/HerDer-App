import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { supabase } from '../lib/supabase';
import DrinkDiaryDetailScreen from './DrinkDiaryDetailScreen'; // Restored import

export default function DrinkDiaryScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [entries, setEntries] = useState([]);

  const fetchEntries = async () => {
    try {
      const { data, error } = await supabase
        .from('drink_diaries')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching diaries:', error.message);
      } else {
        // Map Supabase data structure to our UI model
        const mappedEntries = data.map(item => ({
          id: item.id,
          name: item.drink_name,
          date: new Date(item.created_at).toLocaleDateString('zh-TW', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            weekday: 'short'
          }).toUpperCase().replace(/\//g, '.'),
          price: item.price,
          sugar: item.sugar_level,
          ice: item.ice_level,
          store: item.store_name,
          description: item.notes,
          // We'll need to handle sugarValue/iceValue if they are needed for editing logic later
        }));
        setEntries(mappedEntries);
      }
    } catch (err) {
      console.error('Exception fetching:', err);
    }
  };

  // Initial load and reload on focus
  React.useEffect(() => {
    fetchEntries();
    const unsubscribe = navigation.addListener('focus', () => {
      fetchEntries();
    });
    return unsubscribe;
  }, [navigation]);

  const handleSave = async (entryData) => {
    // Ideally this call is moved to DetailScreen, but we can trigger refresh here
    setModalVisible(false);
    fetchEntries(); // Refresh list after save
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => {
        setSelectedEntry(item);
        setModalVisible(true);
      }}
    >
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.drinkName}>{item.name}</Text>
          <Text style={styles.dateText}>{item.date}</Text>
        </View>
        <View style={styles.priceTag}>
          <Text style={styles.priceText}>NT. {item.price}</Text>
        </View>
      </View>
      <View style={styles.tagsContainer}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{item.sugar}</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{item.ice}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.backButton}>
            <Text style={styles.backButtonText}>{'<'}</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>飲料日記</Text>
            <Text style={styles.headerSubtitle}>喝過什麼記起來！</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => {
            setSelectedEntry(null); // Clear entry for new item
            setModalVisible(true);
          }}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* List Content */}
      <FlatList
        data={entries}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
      />

      {/* Detail Overlay */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet" // iOS style card overlay
        onRequestClose={() => setModalVisible(false)}
      >
        <DrinkDiaryDetailScreen 
          entry={selectedEntry} 
          onClose={() => setModalVisible(false)}
          onSave={handleSave}
          isOverlay={true}
        />
      </Modal>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
          <Image source={require('../assets/icon_nav_home.png')} style={styles.navIconImage} />
          <Text style={styles.navLabel}>首頁</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('DrinkBuddy')}>
          <Image source={require('../assets/icon_nav_buddy.png')} style={styles.navIconImage} />
          <Text style={styles.navLabel}>飲伴</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('DailyQuiz')}>
           <Text style={styles.navIcon}>🥤</Text>
           <Text style={styles.navLabel}>呼朋飲伴</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Image source={require('../assets/icon_nav_diary.png')} style={styles.navIconImage} />
          <Text style={styles.navLabel}>飲料日記</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Settings')}>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginBottom: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#333333',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
    lineHeight: 32,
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
  listContainer: {
    padding: 20,
    paddingBottom: 100, // Space for bottom nav
  },
  card: {
    backgroundColor: '#C8EF1E', // Lime Green
    borderRadius: 30,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  drinkName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },
  dateText: {
    fontSize: 12,
    color: '#555555',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  priceTag: {
    backgroundColor: '#E8F5C8', // Light lime/beige
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 15,
  },
  priceText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'flex-end',
  },
  tag: {
    backgroundColor: '#E8F5C8', // Light lime/beige
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 15,
    minWidth: 60,
    alignItems: 'center',
  },
  tagText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
  },
  bottomNav: {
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
});
