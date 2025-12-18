import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';

const MOCK_CHATS = [
  { id: '1', name: 'User03', message: '聊天文字聊天文字聊天文字' },
  { id: '2', name: 'User04', message: '聊天文字聊天文字聊天文字' },
  { id: '3', name: 'User05', message: '聊天文字聊天文字聊天文字' },
  { id: '4', name: 'User06', message: '聊天文字聊天文字聊天文字' },
  { id: '5', name: 'User06', message: '聊天文字聊天文字聊天文字' },
];

export default function ChatListScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.chatItem}
      onPress={() => navigation.navigate('ChatDetail', { name: item.name })}
    >
      <View style={styles.avatar} />
      <View style={styles.chatInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.lastMessage} numberOfLines={1}>{item.message}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>{'<'}</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>聊天室</Text>
          <Text style={styles.headerSubtitle}>不渴以澀澀喔</Text>
        </View>
      </View>

      {/* Chat List Container */}
      <View style={styles.listContainer}>
        <FlatList
          data={MOCK_CHATS}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFADE', // Light beige background
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  backButton: {
    marginRight: 15,
  },
  backIcon: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000000',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#444444',
    fontWeight: '500',
  },
  listContainer: {
    flex: 1,
    backgroundColor: '#C8EF1E', // Bright Green
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    marginHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    overflow: 'hidden', // Ensure content stays within rounded corners
  },
  listContent: {
    paddingVertical: 10,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#444444', // Dark grey avatar placeholder
    marginRight: 15,
  },
  chatInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#444444', // Dark grey text
    marginBottom: 5,
    letterSpacing: 1,
  },
  lastMessage: {
    fontSize: 14,
    color: '#444444',
    letterSpacing: 1,
  },
  separator: {
    height: 1,
    backgroundColor: '#444444',
    opacity: 0.5,
  },
});
