import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, SafeAreaView, TextInput, KeyboardAvoidingView, Platform } from 'react-native';

const INITIAL_MESSAGES = [
  { id: '1', text: '聊天文字聊天文字聊天文字', sender: 'them' },
  { id: '2', text: '聊天文字聊天文字聊天文字', sender: 'them' },
  { id: '3', text: '聊天文字聊天文字', sender: 'them' },
  { id: '4', text: '聊天文字聊天文字聊天文字', sender: 'me' },
  { id: '5', text: '聊天文字聊天文字聊天文字', sender: 'me' },
  { id: '6', text: '聊天文字聊天文字', sender: 'me' },
];

export default function ChatDetailScreen({ navigation, route }) {
  const { name } = route.params || { name: 'User' };
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        text: inputText,
        sender: 'me',
      };
      setMessages([...messages, newMessage]);
      setInputText('');
    }
  };

  const renderItem = ({ item }) => {
    const isMe = item.sender === 'me';
    return (
      <View style={[styles.messageRow, isMe ? styles.messageRowMe : styles.messageRowThem]}>
        {!isMe && <View style={styles.avatarSmall} />}
        <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
          <Text style={styles.messageText}>{item.text}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backIcon}>{'<'}</Text>
          </TouchableOpacity>
          <View style={styles.headerAvatar} />
          <Text style={styles.headerTitle}>{name}</Text>
        </View>

        <View style={styles.separator} />

        {/* Message List */}
        <FlatList
          data={messages}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
        />

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput 
              style={styles.input}
              placeholder="發送訊息......"
              placeholderTextColor="#666666"
              value={inputText}
              onChangeText={setInputText}
            />
            <TouchableOpacity 
              style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
              onPress={handleSend}
              disabled={!inputText.trim()}
            >
              <Text style={styles.sendButtonText}>發送</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFADE', // Light beige background
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    marginRight: 15,
  },
  backIcon: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  headerAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#444444',
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#444444',
    letterSpacing: 1,
  },
  separator: {
    height: 1,
    backgroundColor: '#000000',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'flex-end',
  },
  messageRowThem: {
    justifyContent: 'flex-start',
  },
  messageRowMe: {
    justifyContent: 'flex-end',
  },
  avatarSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#444444',
    marginRight: 10,
  },
  bubble: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    maxWidth: '70%',
  },
  bubbleThem: {
    backgroundColor: '#D9D9D9', // Grey
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 5,
  },
  bubbleMe: {
    backgroundColor: '#C8EF1E', // Bright Green
    borderBottomRightRadius: 5,
  },
  messageText: {
    fontSize: 14,
    color: '#444444',
    lineHeight: 20,
  },
  inputContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingBottom: 30, // Extra padding for bottom safe area
  },
  inputWrapper: {
    backgroundColor: '#D9D9D9',
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
    marginRight: 10,
    paddingVertical: 5,
  },
  sendButton: {
    backgroundColor: '#C8EF1E',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  sendButtonDisabled: {
    backgroundColor: '#AAAAAA',
    opacity: 0.5,
  },
  sendButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
  },
});
