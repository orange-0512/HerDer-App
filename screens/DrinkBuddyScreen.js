import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList, Dimensions, Modal, TouchableWithoutFeedback } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const COLUMN_COUNT = 3;
const GRID_SPACING = 15;
const ITEM_WIDTH = (width - (GRID_SPACING * (COLUMN_COUNT + 1))) / COLUMN_COUNT;

import { supabase } from '../lib/supabase';
import { results } from '../data/QuizData';

// ... (Dimensions and Constants remain same)

export default function DrinkBuddyScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [filterVisible, setFilterVisible] = useState(false);
  const [currentFilter, setCurrentFilter] = useState('newest'); 
  const [buddies, setBuddies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [myPersonality, setMyPersonality] = useState(null);

  // Fetch Logic
  React.useEffect(() => {
    const fetchBuddies = async () => {
      try {
        setLoading(true);
        // 1. Get current user
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;
        const myId = session.user.id;

        // 2. Get my personality
        const { data: myProfile } = await supabase
          .from('profiles')
          .select('personality_type')
          .eq('id', myId)
          .single();

        if (!myProfile || !myProfile.personality_type) {
          setLoading(false);
          return;
        }

        const myType = myProfile.personality_type;
        setMyPersonality(myType);

        // 3. Determine compatible types
        // Find which types have myType in their compatible list, OR use my compatible list?
        // Let's use standard logic: Show users who are compatible with me.
        // Based on QuizData: results[myType].compatible has names, but we need Codes (A, B...)
        // Actually, let's just show everyone for now, but highlight/filter compatible ones?
        // Or strictly follow "Compatible Buddy". Let's fetch ALL for MVP to ensure data shows up.
        
        let query = supabase
          .from('profiles')
          .select('*')
          .neq('id', myId); // Exclude self

        // Optional: Filter by compatibility if desired. For now, fetch all so user sees something.
        
        const { data: others, error } = await query;
        
        if (error) throw error;

        // 4. Map to UI
        const mappedBuddies = others.filter(u => u.personality_type).map(u => ({
          id: u.id,
          name: u.username || '無名氏',
          personality: u.personality_type,
          date: u.updated_at,
          avatarUrl: results[u.personality_type]?.image // Use personality image as placeholder avatar
        }));

        setBuddies(mappedBuddies);

      } catch (err) {
        console.error('Fetch buddies error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBuddies();
  }, []);

  const filteredBuddies = useMemo(() => {
    let sorted = [...buddies];
    // ... (sorting logic remains same)
    if (currentFilter === 'newest') {
        sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (currentFilter === 'oldest') {
        sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (currentFilter === 'personality') {
        sorted.sort((a, b) => a.personality.localeCompare(b.personality));
    }
    return sorted;
  }, [buddies, currentFilter]);

  const renderItem = ({ item }) => {
    const pData = results[item.personality];
    return (
      <TouchableOpacity 
        style={[styles.gridItem, { backgroundColor: pData?.cardColor || '#D9D9D9' }]}
        onPress={() => {
            // Future: Navigate to Buddy Profile?
            alert(`這裡是 ${item.name} (${pData?.beverage})`);
        }}
      >
        {pData?.image ? (
            <Image source={pData.image} style={styles.gridImage} />
        ) : (
            <Text style={styles.gridItemText}>{item.personality}</Text>
        )}
        <Text style={styles.gridName} numberOfLines={1}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  const filterOptions = [
    { id: 'newest', label: '從新到舊' },
    { id: 'oldest', label: '從舊到新' },
    { id: 'personality', label: '按照飲料人格分類' },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.backButton}>
            <Text style={styles.backButtonText}>{'<'}</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>歷史飲伴</Text>
            <Text style={styles.headerSubtitle}>看看以前跟誰喝過</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.filterButton} onPress={() => setFilterVisible(true)}>
           <Image source={require('../assets/icon_filter.png')} style={styles.filterIcon} /> 
        </TouchableOpacity>
      </View>

      {/* Filter Modal */}
      <Modal
        visible={filterVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setFilterVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setFilterVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.filterMenu}>
              {filterOptions.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={styles.filterOption}
                  onPress={() => {
                    setCurrentFilter(option.id);
                    setFilterVisible(false);
                  }}
                >
                  <Text style={[
                    styles.filterOptionText,
                    currentFilter === option.id && styles.filterOptionTextSelected
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Grid Content */}
      <FlatList
        data={filteredBuddies}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={COLUMN_COUNT}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.row}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
          <Image source={require('../assets/icon_nav_home.png')} style={styles.navIconImage} />
          <Text style={styles.navLabel}>首頁</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Image source={require('../assets/icon_nav_buddy.png')} style={styles.navIconImage} />
          <Text style={styles.navLabel}>飲伴</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('DailyQuiz')}>
           <Text style={styles.navIcon}>🥤</Text>
           <Text style={styles.navLabel}>呼朋飲伴</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('DrinkDiary')}>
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
  filterButton: {
    padding: 5,
  },
  filterIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 100, // Adjust based on header height
    paddingRight: 20,
  },
  filterMenu: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    width: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  filterOption: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  filterOptionText: {
    fontSize: 16,
    color: '#333333',
  },
  filterOptionTextSelected: {
    color: '#8A2BE2',
    fontWeight: 'bold',
  },
  gridContainer: {
    padding: GRID_SPACING,
    paddingBottom: 100, // Space for bottom nav
  },
  row: {
    justifyContent: 'flex-start',
    gap: GRID_SPACING,
    marginBottom: GRID_SPACING,
  },
  gridItem: {
    width: ITEM_WIDTH,
    height: ITEM_WIDTH,
    backgroundColor: '#D9D9D9', // Gray placeholder
    borderRadius: 20, // Rounded corners
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  gridImage: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
    marginBottom: 5,
  },
  gridName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
  },
  gridItemText: {
    color: '#888',
    fontSize: 24,
    fontWeight: 'bold',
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
