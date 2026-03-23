import ComplexResultItemDetailed from '@/components/ComplexResutlItemDetailed'
import SafeScreen from '@/components/SafeScreen'
import { ComplexSearchResultItemResponse } from '@/services/busquedaAPI'
import React from 'react'
import { ScrollView, StyleSheet, View, TouchableOpacity, Text } from 'react-native'
import { useLocalSearchParams, router } from 'expo-router'

const DetailedItemScreen = () => {
  const { data } = useLocalSearchParams()

  let item: ComplexSearchResultItemResponse | null = null
  try {
    item = data ? JSON.parse(Array.isArray(data) ? data[0] : data) : null
  } catch (error) {
    console.error('Error parsing item data:', error)
  }

  if (!item) {
    return (
      <SafeScreen>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>No se pudieron cargar los detalles</Text>
          <TouchableOpacity 
            style={styles.button} 
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>Volver</Text>
          </TouchableOpacity>
        </View>
      </SafeScreen>
    )
  }

  return (
    <SafeScreen>
      <ScrollView style={styles.container}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>← Volver</Text>
        </TouchableOpacity>
        <View style={styles.content}>
          <ComplexResultItemDetailed {...item} />
        </View>
      </ScrollView>
    </SafeScreen>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
  },
  content: {
    padding: 16,
  },
  backButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButtonText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: '600',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f6f7fb',
  },
  errorText: {
    fontSize: 16,
    color: '#dc2626',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
})

export default DetailedItemScreen
