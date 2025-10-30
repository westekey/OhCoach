import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function TeamDetailScreen({ route, navigation }) {
  const { team } = route.params;
  const [activeTab, setActiveTab] = useState('players');

  const players = [
    { id: '1', name: 'Lucas Martin', position: 'Attaquant', number: 10, present: true },
    { id: '2', name: 'Thomas Dubois', position: 'Milieu', number: 8, present: true },
    { id: '3', name: 'Alexandre Petit', position: 'Défenseur', number: 5, present: false },
    { id: '4', name: 'Nicolas Durand', position: 'Gardien', number: 1, present: true },
    { id: '5', name: 'Julien Bernard', position: 'Attaquant', number: 11, present: true },
    { id: '6', name: 'Maxime Leroy', position: 'Milieu', number: 6, present: true },
    { id: '7', name: 'Pierre Moreau', position: 'Défenseur', number: 3, present: false },
    { id: '8', name: 'Antoine Simon', position: 'Défenseur', number: 4, present: true },
  ];

  const matches = [
    {
      id: '1',
      opponent: 'FC Marseille',
      date: 'Samedi 14h00',
      location: 'Domicile',
      status: 'upcoming',
    },
    {
      id: '2',
      opponent: 'AS Monaco',
      date: '15/10/2024',
      score: '2-1',
      status: 'won',
    },
    {
      id: '3',
      opponent: 'PSG',
      date: '08/10/2024',
      score: '0-3',
      status: 'lost',
    },
  ];

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerStyle: {
        backgroundColor: team.color,
      },
      headerTintColor: '#fff',
      headerTitle: team.name,
      headerRight: () => (
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerButton}>
            <Icon name="pencil" size={22} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Icon name="dots-vertical" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, team]);

  const renderPlayer = ({ item }) => (
    <View style={styles.playerItem}>
      <View style={styles.playerNumber}>
        <Text style={styles.playerNumberText}>{item.number}</Text>
      </View>
      <View style={styles.playerInfo}>
        <Text style={styles.playerName}>{item.name}</Text>
        <Text style={styles.playerPosition}>{item.position}</Text>
      </View>
      <View style={[styles.presenceIndicator, item.present && styles.presenceIndicatorActive]}>
        <Icon name={item.present ? 'check' : 'close'} size={16} color="#fff" />
      </View>
    </View>
  );

  const renderMatch = ({ item }) => (
    <View style={styles.matchItem}>
      <View style={styles.matchInfo}>
        <Text style={styles.matchOpponent}>{item.opponent}</Text>
        <Text style={styles.matchDate}>{item.date}</Text>
        {item.status === 'upcoming' && (
          <View style={styles.matchLocation}>
            <Icon name="map-marker" size={14} color="#94a3b8" />
            <Text style={styles.matchLocationText}>{item.location}</Text>
          </View>
        )}
      </View>
      {item.status === 'upcoming' ? (
        <View style={styles.matchStatusBadge}>
          <Text style={styles.matchStatusText}>À venir</Text>
        </View>
      ) : (
        <View style={[styles.matchScore, item.status === 'won' ? styles.matchWon : styles.matchLost]}>
          <Text style={styles.matchScoreText}>{item.score}</Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={[styles.teamHeader, { backgroundColor: team.color }]}>
        <Text style={styles.teamHeaderIcon}>{team.icon}</Text>
        <Text style={styles.teamHeaderName}>{team.name}</Text>
        <Text style={styles.teamHeaderCategory}>{team.category}</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'players' && styles.tabActive]}
          onPress={() => setActiveTab('players')}
        >
          <Text style={[styles.tabText, activeTab === 'players' && styles.tabTextActive]}>
            Joueurs
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'matches' && styles.tabActive]}
          onPress={() => setActiveTab('matches')}
        >
          <Text style={[styles.tabText, activeTab === 'matches' && styles.tabTextActive]}>
            Matchs
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'stats' && styles.tabActive]}
          onPress={() => setActiveTab('stats')}
        >
          <Text style={[styles.tabText, activeTab === 'stats' && styles.tabTextActive]}>
            Statistiques
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {activeTab === 'players' && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Effectif ({players.length})</Text>
              <TouchableOpacity>
                <Icon name="account-plus" size={24} color="#2563eb" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={players}
              renderItem={renderPlayer}
              keyExtractor={(item) => item.id}
            />
          </View>
        )}

        {activeTab === 'matches' && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Calendrier</Text>
              <TouchableOpacity>
                <Icon name="plus-circle" size={24} color="#2563eb" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={matches}
              renderItem={renderMatch}
              keyExtractor={(item) => item.id}
            />
          </View>
        )}

        {activeTab === 'stats' && (
          <ScrollView style={styles.section}>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>8</Text>
                <Text style={styles.statLabel}>Victoires</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>3</Text>
                <Text style={styles.statLabel}>Nuls</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>2</Text>
                <Text style={styles.statLabel}>Défaites</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>28</Text>
                <Text style={styles.statLabel}>Buts pour</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>12</Text>
                <Text style={styles.statLabel}>Buts contre</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>3°</Text>
                <Text style={styles.statLabel}>Classement</Text>
              </View>
            </View>
          </ScrollView>
        )}
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="message" size={20} color="#fff" />
          <Text style={styles.actionButtonText}>Message</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.actionButtonSecondary]}>
          <Icon name="calendar" size={20} color="#2563eb" />
          <Text style={[styles.actionButtonText, styles.actionButtonTextSecondary]}>
            Entraînement
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  headerRight: {
    flexDirection: 'row',
    marginRight: 10,
  },
  headerButton: {
    marginLeft: 15,
  },
  teamHeader: {
    alignItems: 'center',
    padding: 30,
  },
  teamHeaderIcon: {
    fontSize: 60,
    marginBottom: 10,
  },
  teamHeaderName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  teamHeaderCategory: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#2563eb',
  },
  tabText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#2563eb',
  },
  content: {
    flex: 1,
  },
  section: {
    flex: 1,
    padding: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  playerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  playerNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  playerNumberText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  playerInfo: {
    flex: 1,
  },
  playerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f8fafc',
    marginBottom: 3,
  },
  playerPosition: {
    fontSize: 14,
    color: '#94a3b8',
  },
  presenceIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#64748b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  presenceIndicatorActive: {
    backgroundColor: '#16a34a',
  },
  matchItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  matchInfo: {
    flex: 1,
  },
  matchOpponent: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f8fafc',
    marginBottom: 5,
  },
  matchDate: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 3,
  },
  matchLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  matchLocationText: {
    fontSize: 12,
    color: '#94a3b8',
  },
  matchStatusBadge: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  matchStatusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  matchScore: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  matchWon: {
    backgroundColor: '#16a34a',
  },
  matchLost: {
    backgroundColor: '#dc2626',
  },
  matchScoreText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#1e293b',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#94a3b8',
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 15,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 10,
  },
  actionButtonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#2563eb',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  actionButtonTextSecondary: {
    color: '#2563eb',
  },
});
