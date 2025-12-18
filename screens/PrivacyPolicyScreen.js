import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function PrivacyPolicyScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const policyText = `12333333333333333333333
33646827372972318713647
34678134671346731846713
86471467134671381938140
139019783147816371637136
72183709808030hdui2h27y
8fduy9uf901yfuuieowhfiuew
oyf8e9qy28e839e0q9iwduji
qocfhquehcqeu8hcequ8fhe8
fyhe8chye8hye8cfhe8chech
8hc8eche8e8ieiheiheicehihv
iev`;

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>隱私條款</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.textCard}>
          <ScrollView 
            style={styles.scrollView} 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={true}
            indicatorStyle="white"
          >
            <Text style={styles.policyText}>{policyText}</Text>
          </ScrollView>
          {/* Custom Scrollbar Indicator Placeholder - React Native ScrollView handles this, but design shows a specific bar */}
          <View style={styles.scrollBarTrack}>
             <View style={styles.scrollBarThumb} />
          </View>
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
    flex: 1,
  },
  textCard: {
    backgroundColor: '#C8EF1E', // Lime Green
    borderRadius: 30,
    padding: 30,
    flex: 1,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  scrollView: {
    flex: 1,
    marginRight: 10,
  },
  scrollContent: {
    paddingRight: 10,
  },
  policyText: {
    fontSize: 18,
    color: '#000000',
    lineHeight: 28,
    letterSpacing: 1,
  },
  scrollBarTrack: {
    width: 6,
    backgroundColor: '#555555', // Dark grey track
    borderRadius: 3,
    height: '80%', // Not full height
    alignSelf: 'center',
  },
  scrollBarThumb: {
    width: 6,
    height: 60,
    backgroundColor: '#FFFFFF', // White thumb
    borderRadius: 3,
    position: 'absolute',
    top: 20, // Mock position
  },
});
