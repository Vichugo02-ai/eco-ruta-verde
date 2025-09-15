import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { authService, User } from '../lib/auth';
import { offlineQueue } from '../lib/offlineQueue';

export default function DashboardScreen() {
  const [user, setUser] = useState<User | null>(null);
  const [points, setPoints] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [queueStatus, setQueueStatus] = useState({ pending: 0, failed: 0, total: 0 });

  useEffect(() => {
    loadUserData();
    const interval = setInterval(() => {
      setQueueStatus(offlineQueue.getQueueStatus());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const loadUserData = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);

      if (currentUser) {
        const pointsData = await authService.getPoints();
        setPoints(pointsData.current_points);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUserData();
    setRefreshing(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Estás seguro de que quieres cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar sesión',
          style: 'destructive',
          onPress: async () => {
            try {
              await authService.logout();
              // Navigation will handle redirect to login
            } catch (error) {
              console.error('Error logging out:', error);
            }
          },
        },
      ]
    );
  };

  const mockCollections = [
    {
      id: 1,
      date: '2024-01-15',
      type: 'Orgánico',
      weight: 2.5,
      points: 25,
      status: 'Completado',
    },
    {
      id: 2,
      date: '2024-01-12',
      type: 'Reciclable',
      weight: 1.8,
      points: 18,
      status: 'Completado',
    },
    {
      id: 3,
      date: '2024-01-20',
      type: 'Orgánico',
      weight: 0,
      points: 0,
      status: 'Programado',
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>
            ¡Hola, {user?.name?.split(' ')[0] || 'Usuario'}!
          </Text>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={24} color="#4f9d69" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Points Card */}
      <View style={styles.pointsCard}>
        <View style={styles.pointsHeader}>
          <Ionicons name="star" size={24} color="#4f9d69" />
          <Text style={styles.pointsTitle}>Puntos acumulados</Text>
        </View>
        <Text style={styles.pointsValue}>{points}</Text>
        <Text style={styles.pointsSubtitle}>puntos disponibles</Text>
      </View>

      {/* Offline Status */}
      {(queueStatus.pending > 0 || queueStatus.failed > 0) && (
        <View style={styles.offlineCard}>
          <Ionicons name="cloud-offline" size={20} color="#ff6b35" />
          <View style={styles.offlineText}>
            <Text style={styles.offlineTitle}>
              {queueStatus.pending > 0 ? 'Sincronizando...' : 'Error de sincronización'}
            </Text>
            <Text style={styles.offlineSubtitle}>
              {queueStatus.pending} pendiente{queueStatus.pending !== 1 ? 's' : ''},{' '}
              {queueStatus.failed} fallido{queueStatus.failed !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>
      )}

      {/* Next Collection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Próxima recolección</Text>
        <View style={styles.collectionCard}>
          <View style={styles.collectionHeader}>
            <Ionicons name="calendar" size={20} color="#4f9d69" />
            <Text style={styles.collectionDate}>Mañana, 8:00 AM</Text>
          </View>
          <Text style={styles.collectionType}>Orgánico - Residuo de cocina</Text>
          <Text style={styles.collectionNote}>
            Recuerda separar los residuos orgánicos del resto
          </Text>
        </View>
      </View>

      {/* Recent Collections */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recolecciones recientes</Text>
        {mockCollections.map((collection) => (
          <View key={collection.id} style={styles.collectionItem}>
            <View style={styles.collectionItemHeader}>
              <View style={styles.collectionTypeIcon}>
                <Ionicons
                  name={collection.type === 'Orgánico' ? 'leaf' : 'recycle'}
                  size={16}
                  color="#4f9d69"
                />
              </View>
              <View style={styles.collectionItemContent}>
                <Text style={styles.collectionItemTitle}>
                  {collection.type} - {collection.date}
                </Text>
                <Text style={styles.collectionItemSubtitle}>
                  {collection.weight} kg • {collection.points} puntos
                </Text>
              </View>
              <View style={[
                styles.statusBadge,
                collection.status === 'Completado' ? styles.statusCompleted : styles.statusPending
              ]}>
                <Text style={styles.statusText}>{collection.status}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Acciones rápidas</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickAction}>
            <Ionicons name="add-circle" size={24} color="#4f9d69" />
            <Text style={styles.quickActionText}>Programar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Ionicons name="bar-chart" size={24} color="#4f9d69" />
            <Text style={styles.quickActionText}>Reportes</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <Ionicons name="gift" size={24} color="#4f9d69" />
            <Text style={styles.quickActionText}>Canjear</Text>
          </TouchableOpacity>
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
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4f9d69',
  },
  logoutButton: {
    padding: 8,
  },
  pointsCard: {
    backgroundColor: 'white',
    margin: 20,
    marginTop: -10,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pointsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  pointsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#37474f',
    marginLeft: 8,
  },
  pointsValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4f9d69',
    marginBottom: 4,
  },
  pointsSubtitle: {
    fontSize: 14,
    color: '#78909c',
  },
  offlineCard: {
    backgroundColor: '#fff3cd',
    margin: 20,
    marginTop: 0,
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  offlineText: {
    marginLeft: 12,
    flex: 1,
  },
  offlineTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#856404',
  },
  offlineSubtitle: {
    fontSize: 12,
    color: '#856404',
    opacity: 0.8,
  },
  section: {
    margin: 20,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#37474f',
    marginBottom: 12,
  },
  collectionCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  collectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  collectionDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4f9d69',
    marginLeft: 8,
  },
  collectionType: {
    fontSize: 14,
    color: '#37474f',
    marginBottom: 4,
  },
  collectionNote: {
    fontSize: 12,
    color: '#78909c',
  },
  collectionItem: {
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
  collectionItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  collectionTypeIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e8f5e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  collectionItemContent: {
    flex: 1,
  },
  collectionItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#37474f',
  },
  collectionItemSubtitle: {
    fontSize: 12,
    color: '#78909c',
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
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickAction: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    minWidth: 80,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionText: {
    fontSize: 12,
    color: '#4f9d69',
    marginTop: 4,
    fontWeight: '600',
  },
});