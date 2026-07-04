// screens/DaftarPertemuan.js
// Halaman 2: Daftar Pertemuan menggunakan FlatList
// Wajib mengimplementasikan: keyExtractor, ItemSeparatorComponent,
// ListHeaderComponent, ListEmptyComponent

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { pertemuanList, totalPertemuan, semesterInfo } from '../data/JadwalData';

// Komponen untuk setiap item pertemuan
function ItemPertemuan({ item }) {
  return (
    <View style={styles.itemBox}>
      <Text style={styles.judulItem}>
        {item.mataKuliah} — Pertemuan {item.pertemuanKe}
      </Text>
      <Text style={styles.subItem}>
        {item.topik} · {item.tanggal}
      </Text>
    </View>
  );
}

// ListHeaderComponent — judul halaman di atas daftar pertemuan
function ListHeaderComponent() {
  return (
    <View style={styles.headerBox}>
      <Text style={styles.headerTitle}>Total {totalPertemuan} pertemuan · {semesterInfo}</Text>
    </View>
  );
}

// ListEmptyComponent — tampil jika data pertemuan kosong
function ListEmptyComponent() {
  return (
    <View style={styles.emptyBox}>
      <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
    </View>
  );
}

// ItemSeparatorComponent — pemisah visual antar item
function ItemSeparatorComponent() {
  return <View style={styles.separator} />;
}

export default function DaftarPertemuan() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Daftar Pertemuan</Text>

        <FlatList
          data={pertemuanList}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ItemPertemuan item={item} />}
          ListHeaderComponent={ListHeaderComponent}
          ListEmptyComponent={ListEmptyComponent}
          ItemSeparatorComponent={ItemSeparatorComponent}
        />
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
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 12,
    color: '#222',
  },
  headerBox: {
    paddingBottom: 10,
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#444',
  },
  itemBox: {
    paddingVertical: 8,
  },
  judulItem: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111',
  },
  subItem: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#e5e5e5',
  },
  emptyBox: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 12,
    color: '#999',
  },
});