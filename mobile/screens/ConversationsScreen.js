import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import io from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

export default function ConversationsScreen({ navigation }) {
  const [conversations, setConversations] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Connexion Socket.io
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    // Charger les conversations
    loadConversations();

    // Écouter les nouveaux messages
    newSocket.on('new_message', (data) => {
      updateConversationWithNewMessage(data);
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const loadConversations = async () => {
    // Exemple de données - remplacez par votre API
    const mockConversations = [
      {
        id: '1',
        name: 'Équipe U17',
        avatar: '⚽',
        lastMessage: 'Entraînement demain à 18h',
        lastMessageTime: '14:30',
        unreadCount: 3,
        isGroup: true,
      },
      {
        id: '2',
        name: 'Coach Martin',
        avatar: '👤',
        lastMessage: 'La tactique est prête',
        lastMessageTime: '12:15',
        unreadCount: 0,
        isGroup: false,
      },
      {
        id: '3',
        name: 'Parents U15',
        avatar: '👥',
        lastMessage: 'Merci pour les informations',
        lastMessageTime: 'Hier',
        unreadCount: 12,
        isGroup: true,
      },
      {
        id: '4',
        name: 'Thomas Dubois',
        avatar: '👤',
        lastMessage: 'Je serai absent samedi',
        lastMessageTime: 'Hier',
        unreadCount: 0,
        isGroup: false,
      },
    ];
    setConversations(mockConversations);
  };

  const updateConversationWithNewMessage = (data) => {
    // Mettre à jour la liste des conversations avec le nouveau message
    setConversations((prev) => {
      const updated = [...prev];
      const index = updated.findIndex((c) => c.id === data.conversationId);
      if (index !== -1) {
        updated[index].lastMessage = data.message;
        updated[index].lastMessageTime = 'À l\'instant';
        updated[index].unreadCount += 1;
        // Déplacer la conversation en haut
        const conversation = updated.splice(index, 1)[0];
        return [conversation, ...updated];
      }
      return updated;
    });
  };

  const renderConversation = ({ item }) => (
    <TouchableOpacity
      style={styles.conversationItem}
      onPress={() => navigation.navigate('Chat', { conversation: item })}
    >
      <View style={styles.avatarContainer}>
        <Text style={styles.avatar}>{item.avatar}</Text>
        {item.isGroup && (
          <View style={styles.groupBadge}>
            <Icon name="account-group" size={12} color="#fff" />
          </View>
        )}
      </View>

      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={styles.conversationName}>{item.name}</Text>
          <Text style={styles.conversationTime}>{item.lastMessageTime}</Text>
        </View>
        <View style={styles.conversationFooter}>
          <Text style={styles.lastMessage} numberOfLines={1}>
            {item.lastMessage}
          </Text>
          {item.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>
                {item.unreadCount > 99 ? '99+' : item.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Icon name="plus-circle" size={28} color="#2563eb" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="magnify" size={20} color="#94a3b8" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher une conversation..."
          placeholderTextColor="#94a3b8"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredConversations}
        renderItem={renderConversation}
        keyExtractor={(item) => item.id}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#1e293b',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  headerButton: {
    padding: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    margin: 15,
    marginTop: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    padding: 12,
    color: '#f8fafc',
    fontSize: 16,
  },
  list: {
    flex: 1,
  },
  conversationItem: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  avatar: {
    fontSize: 40,
    width: 50,
    height: 50,
    textAlign: 'center',
    lineHeight: 50,
  },
  groupBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#2563eb',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  conversationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  conversationTime: {
    fontSize: 12,
    color: '#94a3b8',
  },
  conversationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMessage: {
    flex: 1,
    fontSize: 14,
    color: '#94a3b8',
  },
  unreadBadge: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginLeft: 10,
  },
  unreadText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
