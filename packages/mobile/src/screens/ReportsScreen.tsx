import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function ReportsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const mockData = {
    month: {
      collections: 12,
      weight: 28.5,
      points: 285,
      co2Saved: 57,
    },
    quarter: {
      collections: 36,
      weight: 85.2,
      points: 852,
      co2Saved: 170,
    },
    year: {
      collections: 145,
      weight: 342.8,
      points: 3428,
      co2Saved: 686,
    },
  };

  const currentData = mockData[selectedPeriod as keyof typeof mockData];

  const chartData = [
    { month: 'Ene', weight: 25.2, points: 252 },
    { month: 'Feb', weight: 28.5, points: 285 },
    { month: 'Mar', weight: 31.8, points: 318 },
    { month: 'Abr', weight: 29.1, points: 291 },
    { month: 'May', weight: 32.4, points: 324 },
    { month: 'Jun', weight: 30.7, points: 307 },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Reportes</Text>
        <Text style={styles.subtitle}>Tu impacto ambiental</Text>
      </View>

      {/* Period Selector */}
      <View style={styles.periodSelector}>
        {[
          { key: 'month', label: 'Mes' },
          { key: 'quarter', label: 'Trimestre' },
          { key: 'year', label: 'Año' },
        ].map((period) => (
          <TouchableOpacity
            key={period.key}
            style={[
              styles.periodButton,
              selectedPeriod === period.key && styles.periodButtonActive,
            ]}
            onPress={() => setSelectedPeriod(period.key)}
          >
            <Text
              style={[
                styles.periodButtonText,
                selectedPeriod === period.key && styles.periodButtonTextActive,
              ]}
            >
              {period.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Stats Cards */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Ionicons name="list" size={24} color="#4f9d69" />
          <Text style={styles.statValue}>{currentData.collections}</Text>
          <Text style={styles.statLabel}>Recolecciones</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="scale" size={24} color="#4f9d69" />
          <Text style={styles.statValue}>{currentData.weight}</Text>
          <Text style={styles.statLabel}>Kg reciclados</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="star" size={24} color="#4f9d69" />
          <Text style={styles.statValue}>{currentData.points}</Text>
          <Text style={styles.statLabel}>Puntos</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="leaf" size={24} color="#4f9d69" />
          <Text style={styles.statValue}>{currentData.co2Saved}</Text>
          <Text style={styles.statLabel}>Kg CO₂ ahorrado</Text>
        </View>
      </View>

      {/* Chart Placeholder */}
      <View style={styles.chartSection}>
        <Text style={styles.sectionTitle}>Tendencia mensual</Text>
        <View style={styles.chartPlaceholder}>
          <Ionicons name="bar-chart" size={48} color="#e0e0e0" />
          <Text style={styles.chartPlaceholderText}>
            Gráfico de evolución mensual
          </Text>
          <Text style={styles.chartPlaceholderSubtext}>
            Aquí se mostraría un gráfico de barras con tu progreso
          </Text>
        </View>
      </View>

      {/* Breakdown by Type */}
      <View style={styles.breakdownSection}>
        <Text style={styles.sectionTitle}>Por tipo de residuo</Text>
        <View style={styles.breakdownList}>
          {[
            { type: 'Orgánico', weight: 18.2, percentage: 64, color: '#4f9d69' },
            { type: 'Reciclable', weight: 7.8, percentage: 27, color: '#68d89b' },
            { type: 'Peligroso', weight: 2.5, percentage: 9, color: '#ff6b35' },
          ].map((item) => (
            <View key={item.type} style={styles.breakdownItem}>
              <View style={styles.breakdownItemHeader}>
                <Text style={styles.breakdownItemType}>{item.type}</Text>
                <Text style={styles.breakdownItemWeight}>{item.weight} kg</Text>
              </View>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${item.percentage}%`, backgroundColor: item.color },
                  ]}
                />
              </View>
              <Text style={styles.breakdownPercentage}>{item.percentage}%</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Achievements */}
      <View style={styles.achievementsSection}>
        <Text style={styles.sectionTitle}>Logros</Text>
        <View style={styles.achievementsList}>
          {[
            { icon: '🌱', title: 'Eco Warrior', description: '25 recolecciones completadas' },
            { icon: '⭐', title: 'Puntos Master', description: 'Más de 1000 puntos acumulados' },
            { icon: '♻️', title: 'Reciclador Pro', description: '100+ kg reciclados' },
          ].map((achievement, index) => (
            <View key={index} style={styles.achievementCard}>
              <Text style={styles.achievementIcon}>{achievement.icon}</Text>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>{achievement.title}</Text>
                <Text style={styles.achievementDescription}>{achievement.description}</Text>
              </View>
            </View>
          ))}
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
  periodSelector: {
    flexDirection: 'row',
    padding: 20,
    paddingTop: 0,
  },
  periodButton: {
    flex: 1,
    padding: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: '#4f9d69',
    borderColor: '#4f9d69',
  },
  periodButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#37474f',
  },
  periodButtonTextActive: {
    color: 'white',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    paddingTop: 0,
  },
  statCard: {
    width: (width - 40) / 2 - 8,
    backgroundColor: 'white',
    padding: 16,
    margin: 4,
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
  chartSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#37474f',
    marginBottom: 16,
  },
  chartPlaceholder: {
    backgroundColor: 'white',
    padding: 40,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chartPlaceholderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#37474f',
    marginTop: 16,
  },
  chartPlaceholderSubtext: {
    fontSize: 12,
    color: '#78909c',
    textAlign: 'center',
    marginTop: 8,
  },
  breakdownSection: {
    padding: 20,
  },
  breakdownList: {
    gap: 16,
  },
  breakdownItem: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  breakdownItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  breakdownItemType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#37474f',
  },
  breakdownItemWeight: {
    fontSize: 14,
    color: '#4f9d69',
    fontWeight: '600',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  breakdownPercentage: {
    fontSize: 12,
    color: '#78909c',
    textAlign: 'right',
  },
  achievementsSection: {
    padding: 20,
    paddingBottom: 40,
  },
  achievementsList: {
    gap: 12,
  },
  achievementCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  achievementIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#37474f',
  },
  achievementDescription: {
    fontSize: 12,
    color: '#78909c',
    marginTop: 2,
  },
});