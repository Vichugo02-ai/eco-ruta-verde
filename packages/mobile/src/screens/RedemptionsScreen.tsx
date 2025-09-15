import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { authService } from '../lib/auth';

interface Partner {
  id: number;
  name: string;
  discount_scheme: string;
}

interface Redemption {
  id: number;
  partner_id: number;
  points_used: number;
  created_at: string;
  partner: Partner;
}

export default function RedemptionsScreen() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [currentPoints, setCurrentPoints] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Load partners (mock data for now)
      setPartners([
        { id: 1, name: 'Tienda Verde', discount_scheme: '10% descuento por cada 100 puntos' },
        { id: 2, name: 'Café Sustentable', discount_scheme: 'Café gratis cada 50 puntos' },
        { id: 3, name: 'Bicicletas Eco', discount_scheme: '15% descuento en accesorios' },
      ]);

      // Load user points and redemptions
      const pointsData = await authService.getPoints();
      setCurrentPoints(pointsData.current_points);

      const redemptionsData = await authService.getRedemptionsHistory();
      setRedemptions(redemptionsData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleRedeem = async (partner: Partner) => {
    // Simple redemption logic - in real app this would be more sophisticated
    const pointsRequired = partner.id === 1 ? 100 : partner.id === 2 ? 50 : 150;

    if (currentPoints < pointsRequired) {
      Alert.alert(
        'Puntos insuficientes',
        `Necesitas ${pointsRequired} puntos para canjear en ${partner.name}. Tienes ${currentPoints} puntos.`,
        [{ text: 'OK' }]
      );
      return;
    }

    Alert.alert(
      'Confirmar canje',
      `¿Canjear ${pointsRequired} puntos en ${partner.name}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Canjear',
          onPress: async () => {
            setLoading(true);
            try {
              await authService.redeemPoints(partner.id, pointsRequired);
              Alert.alert('¡Éxito!', 'Tu canje ha sido procesado.');
              await loadData(); // Refresh data
            } catch (error) {
              Alert.alert('Error', 'No se pudo procesar el canje.');
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Canjear Puntos</Text>
        <Text style={styles.subtitle}>Convierte tus puntos en beneficios</Text>
      </View>

      {/* Current Points */}
      <View style={styles.pointsCard}>
        <View style={styles.pointsHeader}>
          <Ionicons name="star" size={24} color="#4f9d69" />
          <Text style={styles.pointsTitle}>Puntos disponibles</Text>
        </View>
        <Text style={styles.pointsValue}>{currentPoints}</Text>
        <Text style={styles.pointsSubtitle}>puntos para canjear</Text>
      </View>

      {/* Partners */}
      <View style={styles.partnersSection}>
        <Text style={styles.sectionTitle}>Socios disponibles</Text>
        {partners.map((partner) => {
          const pointsRequired = partner.id === 1 ? 100 : partner.id === 2 ? 50 : 150;
          const canRedeem = currentPoints >= pointsRequired;

          return (
            <View key={partner.id} style={styles.partnerCard}>
              <View style={styles.partnerHeader}>
                <View style={styles.partnerIcon}>
                  <Ionicons name="storefront" size={20} color="#4f9d69" />
                </View>
                <View style={styles.partnerInfo}>
                  <Text style={styles.partnerName}>{partner.name}</Text>
                  <Text style={styles.partnerScheme}>{partner.discount_scheme}</Text>
                </View>
              </View>
              <View style={styles.partnerFooter}>
                <Text style={styles.pointsRequired}>
                  {pointsRequired} puntos requeridos
                </Text>
                <TouchableOpacity
                  style={[
                    styles.redeemButton,
                    !canRedeem && styles.redeemButtonDisabled,
                  ]}
                  onPress={() => handleRedeem(partner)}
                  disabled={!canRedeem || loading}
                >
                  <Text style={[
                    styles.redeemButtonText,
                    !canRedeem && styles.redeemButtonTextDisabled,
                  ]}>
                    {loading ? 'Procesando...' : 'Canjear'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>

      {/* Recent Redemptions */}
      {redemptions.length > 0 && (
        <View style={styles.redemptionsSection}>
          <Text style={styles.sectionTitle}>Canjes recientes</Text>
          {redemptions.slice(0, 5).map((redemption) => (
            <View key={redemption.id} style={styles.redemptionItem}>
              <View style={styles.redemptionHeader}>
                <Ionicons name="gift" size={16} color="#4f9d69" />
                <Text style={styles.redemptionPartner}>
                  {redemption.partner?.name || 'Socio'}
                </Text>
                <Text style={styles.redemptionDate}>
                  {new Date(redemption.created_at).toLocaleDateString('es-CO')}
                </Text>
              </View>
              <Text style={styles.redemptionPoints}>
                -{redemption.points_used} puntos
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Info Card */}
      <View style={styles.infoSection}>
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color="#4f9d69" />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>¿Cómo funciona?</Text>
            <Text style={styles.infoText}>
              • Acumula puntos con cada recolección completada{'\n'}
              • Canjea tus puntos en nuestros socios comerciales{'\n'}
              • Los descuentos se aplican automáticamente en el punto de venta{'\n'}
              • Los puntos no expiran mientras mantengas tu cuenta activa
            </Text>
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
  partnersSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#37474f',
    marginBottom: 16,
  },
  partnerCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  partnerHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  partnerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e8f5e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  partnerInfo: {
    flex: 1,
  },
  partnerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#37474f',
    marginBottom: 4,
  },
  partnerScheme: {
    fontSize: 12,
    color: '#78909c',
    lineHeight: 16,
  },
  partnerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pointsRequired: {
    fontSize: 12,
    color: '#4f9d69',
    fontWeight: '600',
  },
  redeemButton: {
    backgroundColor: '#4f9d69',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  redeemButtonDisabled: {
    backgroundColor: '#cccccc',
  },
  redeemButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  redeemButtonTextDisabled: {
    color: '#999999',
  },
  redemptionsSection: {
    padding: 20,
    paddingTop: 0,
  },
  redemptionItem: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  redemptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  redemptionPartner: {
    fontSize: 14,
    fontWeight: '600',
    color: '#37474f',
    marginLeft: 8,
    flex: 1,
  },
  redemptionDate: {
    fontSize: 12,
    color: '#78909c',
  },
  redemptionPoints: {
    fontSize: 12,
    color: '#ff6b35',
    fontWeight: '600',
  },
  infoSection: {
    padding: 20,
    paddingBottom: 40,
  },
  infoCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4f9d69',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 12,
    color: '#78909c',
    lineHeight: 16,
  },
});