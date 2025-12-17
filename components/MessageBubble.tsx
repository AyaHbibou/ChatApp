import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Message } from '../types/Message';

interface Props {
  message: Message;
}

const MessageBubble = ({ message }: Props) => {
  const isUser = message.sender === 'user';

  return (
    <View
      style={[
        styles.bubble,
        isUser ? styles.rightBubble : styles.leftBubble,
      ]}
    >
      <Text style={styles.text}>{message.text}</Text>
    </View>
  );
};

export default MessageBubble;

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '70%',
    padding: 10,
    borderRadius: 15,
    marginVertical: 5,
  },
  leftBubble: {
    backgroundColor: '#e5e5ea',
    alignSelf: 'flex-start',
  },
  rightBubble: {
    backgroundColor: '#007aff',
    alignSelf: 'flex-end',
  },
  text: {
    color: '#000',
  },
});
