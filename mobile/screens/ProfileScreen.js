import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userJson = await AsyncStorage.getItem('user');
      if (userJson) {
        setUser(JSON.parse(userJson));
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Voulez-vous vraiment vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnexer',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('userToken');
            await AsyncStorage.removeItem('user');
            // La navigation sera gérée automatiquement par App.js
          },
        },
      ]
    );
  };

  const MenuItem = ({ icon, title, onPress, showArrow = true, rightElement }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuItemLeft}>
        <Icon name={icon} size={24} color="#2563eb" />
        <Text style={styles.menuItemText}>{title}</Text>
      </View>
      {rightElement || (showArrow && <Icon name="chevron-right" size={24} color="#94a3b8" />)}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user ? `${user.firstName[0]}${user.lastName[0]}` : '?'}
            </Text>
          </View>
          <Text style={styles.name}>
            {user ? `${user.firstName} ${user.lastName}` : 'Utilisateur'}
          </Text>
          <Text style={styles.email}>{user?.email || 'email@example.com'}</Text>
          <TouchableOpacity style={styles.editButton}>
            <Icon name="pencil" size={16} color="#2563eb" />
            <Text style={styles.editButtonText}>Modifier le profil</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Paramètres</Text>

        <MenuItem
          icon="bell"
          title="Notifications"
          showArrow={false}
          rightElement={
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#64748b', true: '#2563eb' }}
              thumbColor="#fff"
            />
          }
        />

        <MenuItem
          icon="moon-waning-crescent"
          title="Mode sombre"
          showArrow={false}
          rightElement={
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#64748b', true: '#2563eb' }}
              thumbColor="#fff"
            />
          }
        />

        <MenuItem
          icon="translate"
          title="Langue"
          onPress={() => Alert.alert('Langue', 'Français (France)')}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>À propos</Text>

        <MenuItem
          icon="information"
          title="À propos de l'application"
          onPress={() => Alert.alert('OhCoach', 'Version 1.0.0')}
        />

        <MenuItem
          icon="help-circle"
          title="Aide & Support"
          onPress={() => Alert.alert('Aide', 'Contactez-nous à support@ohcoach.com')}
        />

        <MenuItem
          icon="shield-check"
          title="Politique de confidentialité"
          onPress={() => Alert.alert('Confidentialité', 'Accéder à la politique de confidentialité')}
        />

        <MenuItem
          icon="file-document"
          title="Conditions d'utilisation"
          onPress={() => Alert.alert('Conditions', 'Accéder aux conditions d\'utilisation')}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mon compte</Text>

        <MenuItem
          icon="account-key"
          title="Changer le mot de passe"
          onPress={() => Alert.alert('Mot de passe', 'Fonctionnalité à venir')}
        />

        <MenuItem
          icon="delete"
          title="Supprimer mon compte"
          onPress={() =>
            Alert.alert(
              'Supprimer le compte',
              'Cette action est irréversible. Êtes-vous sûr ?',
              [
                { text: 'Annuler', style: 'cancel' },
                { text: 'Supprimer', style: 'destructive' },
              ]
            )
          }
        />
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Icon name="logout" size={20} color="#dc2626" />
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>OhCoach v1.0.0</Text>
        <Text style={styles.footerText}>© 2024 Tous droits réservés</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  header: {
    backgroundColor: '#1e293b',
    paddingTop: 60,
    paddingBottom: 30,
  },
  profileSection: {
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginBottom: 5,
  },
  email: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 15,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2563eb',
  },
  editButtonText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#94a3b8',
    textTransform: 'uppercase',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#0f172a',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  menuItemText: {
    fontSize: 16,
    color: '#f8fafc',
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#1e293b',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#dc2626',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#dc2626',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  footerText: {
    fontSize: 12,
    color: '#64748b',
    marginVertical: 2,
  },
});
