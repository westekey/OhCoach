import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { GiftedChat, Bubble, Send, InputToolbar } from 'react-native-gifted-chat';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import io from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

export default function ChatScreen({ route, navigation }) {
  const { conversation } = route.params;
  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    // Configurer le header
    navigation.setOptions({
      headerShown: true,
      headerStyle: {
        backgroundColor: '#1e293b',
      },
      headerTintColor: '#f8fafc',
      headerTitle: () => (
        <View style={styles.headerTitle}>
          <Text style={styles.headerTitleText}>{conversation.name}</Text>
          {conversation.isGroup && (
            <Text style={styles.headerSubtitle}>12 membres</Text>
          )}
        </View>
      ),
      headerRight: () => (
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerButton}>
            <Icon name="video" size={24} color="#f8fafc" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Icon name="phone" size={24} color="#f8fafc" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Icon name="dots-vertical" size={24} color="#f8fafc" />
          </TouchableOpacity>
        </View>
      ),
    });

    loadUser();
    loadMessages();
    setupSocket();

    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, []);

  const loadUser = async () => {
    const userJson = await AsyncStorage.getItem('user');
    if (userJson) {
      const user = JSON.parse(userJson);
      setCurrentUser({
        _id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        avatar: '👤',
      });
    }
  };

  const setupSocket = () => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    newSocket.emit('join_group', { groupId: conversation.id });

    newSocket.on('receive_message', (data) => {
      const newMessage = {
        _id: data.id || Math.random().toString(),
        text: data.message,
        createdAt: new Date(data.timestamp),
        user: {
          _id: data.userId,
          name: data.userName,
          avatar: '👤',
        },
      };
      setMessages((previousMessages) =>
        GiftedChat.append(previousMessages, [newMessage])
      );
    });

    newSocket.on('user_typing', (data) => {
      if (data.userId !== currentUser?._id) {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 3000);
      }
    });
  };

  const loadMessages = () => {
    // Messages d'exemple - remplacez par votre API
    const mockMessages = [
      {
        _id: 1,
        text: 'Entraînement demain à 18h, soyez à l\'heure !',
        createdAt: new Date(Date.now() - 3600000),
        user: {
          _id: 2,
          name: 'Coach Martin',
          avatar: '👤',
        },
      },
      {
        _id: 2,
        text: 'Ok coach, je serai là',
        createdAt: new Date(Date.now() - 3000000),
        user: {
          _id: 1,
          name: 'Moi',
          avatar: '👤',
        },
      },
      {
        _id: 3,
        text: 'N\'oubliez pas vos chaussures de foot',
        createdAt: new Date(Date.now() - 1800000),
        user: {
          _id: 2,
          name: 'Coach Martin',
          avatar: '👤',
        },
      },
    ];
    setMessages(mockMessages);
  };

  const onSend = useCallback((newMessages = []) => {
    setMessages((previousMessages) =>
      GiftedChat.append(previousMessages, newMessages)
    );

    // Envoyer via socket
    if (socket && newMessages[0]) {
      socket.emit('send_message', {
        groupId: conversation.id,
        message: newMessages[0].text,
        userId: currentUser._id,
        userName: currentUser.name,
      });
    }
  }, [socket, conversation, currentUser]);

  const onInputTextChanged = (text) => {
    if (socket && text.length > 0) {
      socket.emit('typing', {
        groupId: conversation.id,
        userId: currentUser?._id,
        userName: currentUser?.name,
      });
    }
  };

  const renderBubble = (props) => {
    return (
      <Bubble
        {...props}
        wrapperStyle={{
          right: {
            backgroundColor: '#2563eb',
          },
          left: {
            backgroundColor: '#1e293b',
          },
        }}
        textStyle={{
          right: {
            color: '#fff',
          },
          left: {
            color: '#f8fafc',
          },
        }}
        timeTextStyle={{
          right: {
            color: '#cbd5e1',
          },
          left: {
            color: '#94a3b8',
          },
        }}
      />
    );
  };

  const renderSend = (props) => {
    return (
      <Send {...props}>
        <View style={styles.sendButton}>
          <Icon name="send" size={24} color="#2563eb" />
        </View>
      </Send>
    );
  };

  const renderInputToolbar = (props) => {
    return (
      <InputToolbar
        {...props}
        containerStyle={styles.inputToolbar}
        primaryStyle={styles.primaryInput}
      />
    );
  };

  const renderFooter = () => {
    if (isTyping) {
      return (
        <View style={styles.typingContainer}>
          <Text style={styles.typingText}>En train d'écrire...</Text>
        </View>
      );
    }
    return null;
  };

  if (!currentUser) {
    return null;
  }

  return (
    <View style={styles.container}>
      <GiftedChat
        messages={messages}
        onSend={(messages) => onSend(messages)}
        user={currentUser}
        renderBubble={renderBubble}
        renderSend={renderSend}
        renderInputToolbar={renderInputToolbar}
        renderFooter={renderFooter}
        onInputTextChanged={onInputTextChanged}
        placeholder="Écrire un message..."
        alwaysShowSend
        scrollToBottom
        locale="fr"
        timeFormat="HH:mm"
        dateFormat="DD/MM/YYYY"
        renderUsernameOnMessage={conversation.isGroup}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  headerTitle: {
    alignItems: 'center',
  },
  headerTitleText: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#94a3b8',
    fontSize: 12,
  },
  headerRight: {
    flexDirection: 'row',
    marginRight: 10,
  },
  headerButton: {
    marginLeft: 15,
  },
  inputToolbar: {
    backgroundColor: '#1e293b',
    borderTopColor: '#334155',
    borderTopWidth: 1,
    padding: 5,
  },
  primaryInput: {
    alignItems: 'center',
  },
  sendButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginBottom: 5,
  },
  typingContainer: {
    padding: 10,
    marginLeft: 10,
  },
  typingText: {
    color: '#94a3b8',
    fontSize: 12,
    fontStyle: 'italic',
  },
});
