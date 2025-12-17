import React, { useState } from 'react';
import {
  View,
  FlatList,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Message } from '../types/Message';
import MessageBubble from '../components/MessageBubble';

const ChatScreen = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Bonjour, comment ça va ?', sender: 'other' },
    { id: '2', text: 'Très bien, merci ! Et toi ?', sender: 'user' },
    { id: '3', text: 'Bonjour, comment ça va ?', sender: 'other' },
    { id: '4', text: 'Très bien, merci ! Et toi ?', sender: 'user' },
    { id: '5', text: 'je m appelle Aya hbibou,Et toi ?', sender: 'other' },
    { id: '6', text: 'Je suis Khaoula ', sender: 'user' },
  ]);

  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (inputText.trim() === '') return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* FlatList */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        contentContainerStyle={styles.list}
      />

      {/* Input */}
      <TextInput
        style={styles.input}
        placeholder="Écrivez un message..."
        value={inputText}
        onChangeText={setInputText}
        onSubmitEditing={handleSend}
      />
    </KeyboardAvoidingView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  list: {
    flexGrow: 1,
    justifyContent: 'flex-start',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    padding: 12,
    marginVertical: 10,
  },
});
