import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { offlineQueue } from '../lib/offlineQueue';

export default function ScheduleScreen() {
  const [residueType, setResidueType] = useState('organic');
  const [frequency, setFrequency] = useState('weekly');
  const [dayOfWeek, setDayOfWeek] = useState('monday');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSchedule = async () => {
    if (!residueType) {
      Alert.alert('Error', 'Por favor selecciona un tipo de residuo');
      return;
    }

    setIsSubmitting(true);

    try {
      const requestData = {
        residue_type_id: residueType === 'organic' ? 1 : residueType === 'inorganic' ? 2 : 3,
        frequency,
        day_of_week: dayOfWeek,
        notes,
        scheduled_date: new Date().toISOString().split('T')[0],
      };

      // Add to offline queue for processing
      await offlineQueue.addToQueue('collection_request', requestData);

      Alert.alert(
        'Solicitud enviada',
        'Tu solicitud de recolección ha sido programada. Se procesará cuando tengas conexión.',
        [{ text: 'OK' }]
      );

      // Reset form
      setResidueType('organic');
      setFrequency('weekly');
      setDayOfWeek('monday');
      setNotes('');
    } catch (error) {
      Alert.alert('Error', 'No se pudo programar la recolección');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Programar Recolección</Text>
        <Text style={styles.subtitle}>
          Solicita la recolección de tus residuos reciclables
        </Text>
      </View>

      <View style={styles.form}>
        {/* Residue Type */}
        <View style={styles.field}>
          <Text style={styles.label}>Tipo de residuo</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={residueType}
              onValueChange={setResidueType}
              style={styles.picker}
            >
              <Picker.Item label="Orgánico (FO, FV, poda)" value="organic" />
              <Picker.Item label="Reciclable inorgánico" value="inorganic" />
              <Picker.Item label="Peligroso" value="hazardous" />
            </Picker>
          </View>
        </View>

        {/* Frequency */}
        <View style={styles.field}>
          <Text style={styles.label}>Frecuencia</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={frequency}
              onValueChange={setFrequency}
              style={styles.picker}
            >
              <Picker.Item label="Semanal" value="weekly" />
              <Picker.Item label="Quincenal" value="biweekly" />
              <Picker.Item label="Mensual" value="monthly" />
              <Picker.Item label="Una vez" value="once" />
            </Picker>
          </View>
        </View>

        {/* Day of Week */}
        {frequency !== 'once' && (
          <View style={styles.field}>
            <Text style={styles.label}>Día de la semana</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={dayOfWeek}
                onValueChange={setDayOfWeek}
                style={styles.picker}
              >
                <Picker.Item label="Lunes" value="monday" />
                <Picker.Item label="Martes" value="tuesday" />
                <Picker.Item label="Miércoles" value="wednesday" />
                <Picker.Item label="Jueves" value="thursday" />
                <Picker.Item label="Viernes" value="friday" />
                <Picker.Item label="Sábado" value="saturday" />
                <Picker.Item label="Domingo" value="sunday" />
              </Picker>
            </View>
          </View>
        )}

        {/* Notes */}
        <View style={styles.field}>
          <Text style={styles.label}>Notas adicionales (opcional)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Ej: Tengo mucho material este mes..."
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={3}
          />
        </View>

        {/* Info Cards */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Información importante</Text>

          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={20} color="#4f9d69" />
            <View style={styles.infoContent}>
              <Text style={styles.infoCardTitle}>Horarios de recolección</Text>
              <Text style={styles.infoCardText}>
                Lunes a viernes: 8:00 AM - 6:00 PM{'\n'}
                Sábados: 8:00 AM - 12:00 PM
              </Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Ionicons name="leaf" size={20} color="#4f9d69" />
            <View style={styles.infoContent}>
              <Text style={styles.infoCardTitle}>Separación de residuos</Text>
              <Text style={styles.infoCardText}>
                Asegúrate de separar correctamente los residuos según el tipo seleccionado.
              </Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Ionicons name="notifications" size={20} color="#4f9d69" />
            <View style={styles.infoContent}>
              <Text style={styles.infoCardTitle}>Notificaciones</Text>
              <Text style={styles.infoCardText}>
                Recibirás confirmación por WhatsApp con el número de turno asignado.
              </Text>
            </View>
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
          onPress={handleSchedule}
          disabled={isSubmitting}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'Programando...' : 'Programar Recolección'}
          </Text>
        </TouchableOpacity>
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
  form: {
    padding: 20,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#37474f',
    marginBottom: 8,
  },
  pickerContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  picker: {
    height: 50,
  },
  textInput: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    padding: 12,
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  infoSection: {
    marginBottom: 30,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#37474f',
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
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
  infoCardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#37474f',
    marginBottom: 4,
  },
  infoCardText: {
    fontSize: 12,
    color: '#78909c',
    lineHeight: 16,
  },
  submitButton: {
    backgroundColor: '#4f9d69',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  submitButtonDisabled: {
    backgroundColor: '#cccccc',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});