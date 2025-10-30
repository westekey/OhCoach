import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Svg, {
  Rect,
  Circle,
  Line,
  Path,
  G,
  Text as SvgText,
} from 'react-native-svg';

export default function TacticalBoardScreen() {
  const [mode, setMode] = useState('select'); // select, player, draw, arrow
  const [players, setPlayers] = useState([]);
  const [drawings, setDrawings] = useState([]);
  const [showToolbar, setShowToolbar] = useState(true);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const fieldWidth = 350;
  const fieldHeight = 500;

  const addPlayer = () => {
    const newPlayer = {
      id: Date.now().toString(),
      x: fieldWidth / 2,
      y: fieldHeight / 2,
      number: players.length + 1,
      color: '#2563eb',
    };
    setPlayers([...players, newPlayer]);
  };

  const movePlayer = (id, x, y) => {
    setPlayers(
      players.map((p) =>
        p.id === id ? { ...p, x: Math.max(0, Math.min(fieldWidth, x)), y: Math.max(0, Math.min(fieldHeight, y)) } : p
      )
    );
  };

  const deletePlayer = (id) => {
    setPlayers(players.filter((p) => p.id !== id));
    setSelectedPlayer(null);
  };

  const clearAll = () => {
    Alert.alert(
      'Effacer tout',
      'Voulez-vous vraiment tout effacer ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Effacer',
          style: 'destructive',
          onPress: () => {
            setPlayers([]);
            setDrawings([]);
            setSelectedPlayer(null);
          },
        },
      ]
    );
  };

  const saveTactic = () => {
    Alert.alert('Succès', 'Tactique sauvegardée avec succès');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tableau Tactique</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity onPress={saveTactic} style={styles.headerButton}>
            <Icon name="content-save" size={24} color="#2563eb" />
          </TouchableOpacity>
          <TouchableOpacity onPress={clearAll} style={styles.headerButton}>
            <Icon name="delete" size={24} color="#dc2626" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.fieldContainer}>
          <Svg width={fieldWidth} height={fieldHeight} style={styles.field}>
            {/* Terrain de football */}
            <Rect
              x="0"
              y="0"
              width={fieldWidth}
              height={fieldHeight}
              fill="#16a34a"
              stroke="#fff"
              strokeWidth="2"
            />

            {/* Ligne médiane */}
            <Line
              x1="0"
              y1={fieldHeight / 2}
              x2={fieldWidth}
              y2={fieldHeight / 2}
              stroke="#fff"
              strokeWidth="2"
            />

            {/* Cercle central */}
            <Circle
              cx={fieldWidth / 2}
              cy={fieldHeight / 2}
              r="40"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
            />
            <Circle
              cx={fieldWidth / 2}
              cy={fieldHeight / 2}
              r="3"
              fill="#fff"
            />

            {/* Surface supérieure */}
            <Rect
              x={fieldWidth / 2 - 80}
              y="0"
              width="160"
              height="60"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
            />

            {/* Surface de réparation supérieure */}
            <Rect
              x={fieldWidth / 2 - 50}
              y="0"
              width="100"
              height="25"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
            />

            {/* Surface inférieure */}
            <Rect
              x={fieldWidth / 2 - 80}
              y={fieldHeight - 60}
              width="160"
              height="60"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
            />

            {/* Surface de réparation inférieure */}
            <Rect
              x={fieldWidth / 2 - 50}
              y={fieldHeight - 25}
              width="100"
              height="25"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
            />

            {/* Joueurs */}
            {players.map((player) => (
              <G key={player.id}>
                <Circle
                  cx={player.x}
                  cy={player.y}
                  r="20"
                  fill={selectedPlayer === player.id ? '#f59e0b' : player.color}
                  stroke="#fff"
                  strokeWidth="2"
                  onPress={() => {
                    if (mode === 'select') {
                      setSelectedPlayer(player.id);
                    }
                  }}
                />
                <SvgText
                  x={player.x}
                  y={player.y + 5}
                  fill="#fff"
                  fontSize="16"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {player.number}
                </SvgText>
              </G>
            ))}
          </Svg>
        </View>

        {selectedPlayer && (
          <View style={styles.playerControls}>
            <Text style={styles.playerControlsTitle}>Joueur sélectionné</Text>
            <View style={styles.playerControlsButtons}>
              <TouchableOpacity
                style={styles.moveButton}
                onPress={() => {
                  const player = players.find((p) => p.id === selectedPlayer);
                  if (player) movePlayer(selectedPlayer, player.x, player.y - 30);
                }}
              >
                <Icon name="arrow-up" size={24} color="#f8fafc" />
              </TouchableOpacity>
            </View>
            <View style={styles.playerControlsButtons}>
              <TouchableOpacity
                style={styles.moveButton}
                onPress={() => {
                  const player = players.find((p) => p.id === selectedPlayer);
                  if (player) movePlayer(selectedPlayer, player.x - 30, player.y);
                }}
              >
                <Icon name="arrow-left" size={24} color="#f8fafc" />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.moveButton, styles.deleteButton]}
                onPress={() => deletePlayer(selectedPlayer)}
              >
                <Icon name="delete" size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.moveButton}
                onPress={() => {
                  const player = players.find((p) => p.id === selectedPlayer);
                  if (player) movePlayer(selectedPlayer, player.x + 30, player.y);
                }}
              >
                <Icon name="arrow-right" size={24} color="#f8fafc" />
              </TouchableOpacity>
            </View>
            <View style={styles.playerControlsButtons}>
              <TouchableOpacity
                style={styles.moveButton}
                onPress={() => {
                  const player = players.find((p) => p.id === selectedPlayer);
                  if (player) movePlayer(selectedPlayer, player.x, player.y + 30);
                }}
              >
                <Icon name="arrow-down" size={24} color="#f8fafc" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {showToolbar && (
        <View style={styles.toolbar}>
          <TouchableOpacity
            style={[styles.toolButton, mode === 'select' && styles.toolButtonActive]}
            onPress={() => setMode('select')}
          >
            <Icon name="cursor-default" size={24} color={mode === 'select' ? '#fff' : '#94a3b8'} />
            <Text style={[styles.toolButtonText, mode === 'select' && styles.toolButtonTextActive]}>
              Sélectionner
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toolButton, mode === 'player' && styles.toolButtonActive]}
            onPress={() => {
              addPlayer();
              setMode('select');
            }}
          >
            <Icon name="account-plus" size={24} color={mode === 'player' ? '#fff' : '#94a3b8'} />
            <Text style={[styles.toolButtonText, mode === 'player' && styles.toolButtonTextActive]}>
              Joueur
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toolButton, mode === 'draw' && styles.toolButtonActive]}
            onPress={() => setMode('draw')}
          >
            <Icon name="pencil" size={24} color={mode === 'draw' ? '#fff' : '#94a3b8'} />
            <Text style={[styles.toolButtonText, mode === 'draw' && styles.toolButtonTextActive]}>
              Dessiner
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toolButton, mode === 'arrow' && styles.toolButtonActive]}
            onPress={() => setMode('arrow')}
          >
            <Icon name="arrow-right-bold" size={24} color={mode === 'arrow' ? '#fff' : '#94a3b8'} />
            <Text style={[styles.toolButtonText, mode === 'arrow' && styles.toolButtonTextActive]}>
              Flèche
            </Text>
          </TouchableOpacity>
        </View>
      )}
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 15,
  },
  headerButton: {
    padding: 5,
  },
  scrollContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  fieldContainer: {
    backgroundColor: '#1e293b',
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
  },
  field: {
    backgroundColor: '#16a34a',
  },
  playerControls: {
    backgroundColor: '#1e293b',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  playerControlsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginBottom: 15,
  },
  playerControlsButtons: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 5,
  },
  moveButton: {
    backgroundColor: '#2563eb',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: '#dc2626',
  },
  toolbar: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  toolButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  toolButtonActive: {
    backgroundColor: '#2563eb',
  },
  toolButtonText: {
    fontSize: 10,
    color: '#94a3b8',
    marginTop: 5,
  },
  toolButtonTextActive: {
    color: '#fff',
  },
});
