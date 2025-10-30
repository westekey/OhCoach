import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function TeamsScreen({ navigation }) {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    loadTeams();
  }, []);

  const loadTeams = () => {
    // Données d'exemple - remplacez par votre API
    const mockTeams = [
      {
        id: '1',
        name: 'Équipe U17',
        category: 'U17 Garçons',
        players: 18,
        nextMatch: 'Samedi 14h00',
        icon: '⚽',
        color: '#2563eb',
      },
      {
        id: '2',
        name: 'Équipe U15',
        category: 'U15 Garçons',
        players: 16,
        nextMatch: 'Dimanche 10h00',
        icon: '⚽',
        color: '#16a34a',
      },
      {
        id: '3',
        name: 'Équipe U19',
        category: 'U19 Filles',
        players: 14,
        nextMatch: 'Samedi 16h00',
        icon: '⚽',
        color: '#dc2626',
      },
      {
        id: '4',
        name: 'Seniors A',
        category: 'Seniors Masculins',
        players: 22,
        nextMatch: 'Dimanche 15h00',
        icon: '⚽',
        color: '#f59e0b',
      },
    ];
    setTeams(mockTeams);
  };

  const renderTeam = ({ item }) => (
    <TouchableOpacity
      style={styles.teamCard}
      onPress={() => navigation.navigate('TeamDetail', { team: item })}
    >
      <View style={[styles.teamIcon, { backgroundColor: item.color }]}>
        <Text style={styles.teamIconText}>{item.icon}</Text>
      </View>

      <View style={styles.teamInfo}>
        <Text style={styles.teamName}>{item.name}</Text>
        <Text style={styles.teamCategory}>{item.category}</Text>

        <View style={styles.teamStats}>
          <View style={styles.stat}>
            <Icon name="account-group" size={16} color="#94a3b8" />
            <Text style={styles.statText}>{item.players} joueurs</Text>
          </View>
          <View style={styles.stat}>
            <Icon name="calendar" size={16} color="#94a3b8" />
            <Text style={styles.statText}>{item.nextMatch}</Text>
          </View>
        </View>
      </View>

      <Icon name="chevron-right" size={24} color="#94a3b8" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mes Équipes</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Icon name="plus-circle" size={28} color="#2563eb" />
        </TouchableOpacity>
      </View>

      <View style={styles.quickStats}>
        <View style={styles.quickStatItem}>
          <Text style={styles.quickStatNumber}>{teams.length}</Text>
          <Text style={styles.quickStatLabel}>Équipes</Text>
        </View>
        <View style={styles.quickStatItem}>
          <Text style={styles.quickStatNumber}>
            {teams.reduce((acc, team) => acc + team.players, 0)}
          </Text>
          <Text style={styles.quickStatLabel}>Joueurs</Text>
        </View>
        <View style={styles.quickStatItem}>
          <Text style={styles.quickStatNumber}>4</Text>
          <Text style={styles.quickStatLabel}>Matchs</Text>
        </View>
      </View>

      <FlatList
        data={teams}
        renderItem={renderTeam}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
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
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#1e293b',
    marginBottom: 10,
  },
  quickStatItem: {
    alignItems: 'center',
  },
  quickStatNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 5,
  },
  quickStatLabel: {
    fontSize: 12,
    color: '#94a3b8',
  },
  list: {
    padding: 15,
  },
  teamCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },
  teamIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  teamIconText: {
    fontSize: 30,
  },
  teamInfo: {
    flex: 1,
  },
  teamName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginBottom: 3,
  },
  teamCategory: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 8,
  },
  teamStats: {
    flexDirection: 'row',
    gap: 15,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statText: {
    fontSize: 12,
    color: '#94a3b8',
  },
});
