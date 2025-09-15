import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HistoryScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const mockHistory = [
    {
      id: 1,
      date: '2024-01-15',
      type: 'Orgánico',
      weight: 2.5,
      points: 25,
      status: 'Completado',
      turnNumber: 15,
    },
    {
      id: 2,
      date: '2024-01-12',
      type: 'Reciclable',
      weight: 1.8,
      points: 18,
      status: 'Completado',
      turnNumber: 8,
    },
    {
      id: 3,
      date: '2024-01-10',
      type: 'Orgánico',
      weight: 3.2,
      points: 32,
      status: 'Completado',
      turnNumber: 22,
    },
    {
      id: 4,
      date: '2024-01-08',
      type: 'Peligroso',
      weight: 0.5,
      points: 15,
      status: 'Completado',
      turnNumber: 3,
    },
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const totalCollections = mockHistory.length;
  const totalWeight = mockHistory.reduce((sum, item) => sum + item.weight, 0);
  const totalPoints = mockHistory.reduce((sum, item) => sum + item.points, 0);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Historial de Recolecciones</Text>
        <Text style={styles.subtitle}>Tu contribución al medio ambiente</Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="list" size={24} color="#4f9d69" />
          <Text style={styles.statValue}>{totalCollections}</Text>
          <Text style={styles.statLabel}>Recolecciones</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="scale" size={24} color="#4f9d69" />
          <Text style={styles.statValue}>{totalWeight.toFixed(1)}</Text>
          <Text style={styles.statLabel}>Kg reciclados</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="star" size={24} color="#4f9d69" />
          <Text style={styles.statValue}>{totalPoints}</Text>
          <Text style={styles.statLabel}>Puntos ganados</Text>
        </View>
      </View>

      {/* History List */}
      <View style={styles.historySection}>
        <Text style={styles.sectionTitle}>Recolecciones realizadas</Text>
        {mockHistory.map((item) => (
          <View key={item.id} style={styles.historyItem}>
            <View style={styles.historyItemHeader}>
              <View style={styles.typeIcon}>
                <Ionicons
                  name={
                    item.type === 'Orgánico' ? 'leaf' :
                    item.type === 'Reciclable' ? 'recycle' : 'warning'
                  }
                  size={20}
                  color="#4f9d69"
                />
              </View>
              <View style={styles.historyItemContent}>
                <Text style={styles.historyItemTitle}>
                  {item.type} - {item.date}
                </Text>
                <Text style={styles.historyItemSubtitle}>
                  Turno #{item.turnNumber} • {item.weight} kg • {item.points} puntos
                </Text>
              </View>
              <View style={[
                styles.statusBadge,
                item.status === 'Completado' ? styles.statusCompleted : styles.statusPending
              ]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Environmental Impact */}
      <View style={styles.impactSection}>
        <Text style={styles.sectionTitle}>Impacto ambiental</Text>
        <View style={styles.impactCard}>
          <Ionicons name="earth" size={32} color="#4f9d69" />
          <View style={styles.impactContent}>
            <Text style={styles.impactTitle}>¡Gracias por tu contribución!</Text>
            <Text style={styles.impactText}>
              Con {totalWeight.toFixed(1)} kg de residuos reciclados has contribuido a:
            </Text>
            <View style={styles.impactStats}>
              <Text style={styles.impactStat}>• Reducir emisiones de CO₂ equivalente a plantar {Math.round(totalWeight * 2)} árboles</Text>
              <Text style={styles.impactStat}>• Ahorrar energía suficiente para {Math.round(totalWeight * 10)} horas de iluminación LED</Text>
              <Text style={styles.impactStat}>• Prevenir contaminación de {Math.round(totalWeight * 5)} litros de agua</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#bee6ce',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4f9d69',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#4f9d69',
    opacity: 0.8,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 20,
    paddingTop: 0,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    marginHorizontal: 4,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4f9d69',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#78909c',
    textAlign: 'center',
    marginTop: 4,
  },
  historySection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#37474f',
    marginBottom: 16,
  },
  historyItem: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  historyItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e8f5e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  historyItemContent: {
    flex: 1,
  },
  historyItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#37474f',
  },
  historyItemSubtitle: {
    fontSize: 12,
    color: '#78909c',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusCompleted: {
    backgroundColor: '#e8f5e8',
  },
  statusPending: {
    backgroundColor: '#fff3cd',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#4f9d69',
  },
  impactSection: {
    padding: 20,
    paddingTop: 0,
  },
  impactCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  impactContent: {
    marginLeft: 16,
    flex: 1,
  },
  impactTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4f9d69',
    marginBottom: 8,
  },
  impactText: {
    fontSize: 14,
    color: '#37474f',
    marginBottom: 12,
  },
  impactStats: {
    gap: 8,
  },
  impactStat: {
    fontSize: 12,
    color: '#78909c',
    lineHeight: 16,
  },
});