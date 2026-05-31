import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import apiClient from '../lib/apiClient';

export default function HallDetailsScreen({ route }: any) {
  const { hallId } = route.params;
  const [hall, setHall] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHall = async () => {
      try {
        const response = await apiClient.get(`/Halls/${hallId}`);
        setHall(response.data);
      } catch (err) {
        Alert.alert('Error', 'Could not load hall details.');
      } finally {
        setLoading(false);
      }
    };
    fetchHall();
  }, [hallId]);

  const handleBook = () => {
    // In a full implementation, this would open a calendar picker and trigger Razorpay SDK for React Native
    Alert.alert('Coming Soon', 'Mobile Booking & Razorpay Native integration will be implemented in the next sprint.');
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  if (!hall) return <View style={styles.container}><Text>Hall not found.</Text></View>;

  return (
    <ScrollView style={styles.container}>
      {hall.imageUrl ? (
        <Image source={{ uri: hall.imageUrl }} style={styles.image} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={{color: '#9ca3af'}}>No Image</Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.name}>{hall.name}</Text>
        <Text style={styles.location}>{hall.fullAddress}, {hall.city}, {hall.state}</Text>

        <View style={styles.badgeContainer}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Capacity: {hall.capacity}</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>₹{hall.pricePerDay} / day</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{hall.description}</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.bookButton} onPress={handleBook}>
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 250 },
  imagePlaceholder: { width: '100%', height: 250, backgroundColor: '#e5e7eb', justifyContent: 'center', alignItems: 'center' },
  content: { padding: 20 },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 5 },
  location: { color: '#6b7280', fontSize: 14, marginBottom: 20 },
  badgeContainer: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  badge: { backgroundColor: '#f3f4f6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  badgeText: { fontSize: 12, fontWeight: '600', color: '#374151' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  description: { fontSize: 15, lineHeight: 22, color: '#4b5563' },
  footer: { padding: 20, paddingBottom: 40, borderTopWidth: 1, borderColor: '#f3f4f6' },
  bookButton: { backgroundColor: '#2563eb', padding: 16, borderRadius: 10, alignItems: 'center' },
  bookButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
