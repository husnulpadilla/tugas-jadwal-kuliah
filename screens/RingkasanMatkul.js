// screens/RingkasanMatkul.js
// Halaman 1: Ringkasan Mata Kuliah menggunakan map()

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { mataKuliahList } from '../data/JadwalData';

export default function RingkasanMatkul() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.headerTitle}>Jadwal Kuliah</Text>

        <ScrollView>
          <Text style={styles.sectionLabel}>Mata Kuliah Semester Ini</Text>

          {/* Menggunakan map() untuk menampilkan ringkasan seluruh mata kuliah */}
          {mataKuliahList.map((mk) => (
            <View key={mk.id} style={styles.itemBox}>
              <Text style={styles.namaMatkul}>{mk.nama}</Text>
              <Text style={styles.detailMatkul}>
                {mk.kode} · {mk.sks} SKS · {mk.dosen}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 16,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 12,
    color: '#222',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 10,
    color: '#333',
  },
  itemBox: {
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  namaMatkul: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
    marginBottom: 2,
  },
  detailMatkul: {
    fontSize: 12,
    color: '#666',
  },
});