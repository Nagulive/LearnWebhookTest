import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from 'react-native';
import apiClient from '../lib/apiClient';

interface Hall {
  id: string;
  name: string;
  city: string;
  state: string;
  pricePerDay: number;
  imageUrl?: string;
}

export default function HomeScreen({ navigation }: any) {
  const [halls, setHalls] = useState<Hall[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHalls = async () => {
      try {
        const response = await apiClient.get('/Halls');
        setHalls(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHalls();
  }, []);

  const renderHall = ({ item }: { item: Hall }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Details', { hallId: item.id })}
    >
      {item.imageUrl ? (
        <Image source={{ uri: item.imageUrl }} style={styles.image} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={{color: '#9ca3af'}}>No Image</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>{item.city}, {item.state}</Text>
        <Text style={styles.price}>₹{item.pricePerDay} / day</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#2563eb" />
      ) : (
        <FlatList
          data={halls}
          keyExtractor={(item) => item.id}
          renderItem={renderHall}
          contentContainerStyle={{ padding: 15 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', justifyContent: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 12, marginBottom: 15, overflow: 'hidden', elevation: 2 },
  image: { width: '100%', height: 180 },
  imagePlaceholder: { width: '100%', height: 180, backgroundColor: '#e5e7eb', justifyContent: 'center', alignItems: 'center' },
  info: { padding: 15 },
  name: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  location: { color: '#6b7280', marginBottom: 10 },
  price: { fontSize: 16, fontWeight: 'bold', color: '#1d4ed8' }
});
