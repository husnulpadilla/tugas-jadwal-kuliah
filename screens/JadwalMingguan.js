// screens/JadwalMingguan.js
// Halaman 3: Jadwal Kuliah per Hari menggunakan SectionList
// Header hari terbedakan secara visual, dan pesan jika hari tidak ada jadwal

import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { jadwalMingguan } from '../data/JadwalData';

// Setiap item jadwal dalam satu hari
function ItemJadwal({ item }) {
  return (
    <View style={styles.itemBox}>
      <Text style={styles.namaMatkul}>{item.mataKuliah}</Text>
      <Text style={styles.detailJadwal}>
        {item.ruangan} · {item.jamMulai} - {item.jamSelesai}
      </Text>
    </View>
  );
}

// Header untuk tiap section (nama hari), dibuat terbedakan secara visual
function SectionHeader({ section }) {
  return (
    <View style={styles.sectionHeaderBox}>
      <Text style={styles.sectionHeaderText}>{section.hari}</Text>
    </View>
  );
}

export default function JadwalMingguan() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Jadwal Mingguan</Text>
        <Text style={styles.subTitle}>Jadwal Kuliah Mingguan</Text>

        <SectionList
          sections={jadwalMingguan}
          keyExtractor={(item, index) => item.id ?? `empty-${index}`}
          renderItem={({ item }) => <ItemJadwal item={item} />}
          renderSectionHeader={({ section }) => <SectionHeader section={section} />}
          // Menampilkan pesan jika hari tersebut tidak ada jadwal
          renderSectionFooter={({ section }) =>
            section.data.length === 0 ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyText}>Tidak ada jadwal hari ini.</Text>
              </View>
            ) : null
          }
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
    color: '#222',
  },
  subTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#333',
    marginTop: 8,
    marginBottom: 4,
  },
  sectionHeaderBox: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 6,
    paddingHorizontal: 4,
    marginTop: 8,
  },
  sectionHeaderText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0a5cd8',
  },
  itemBox: {
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderRadius: 10,
    padding: 10,
    marginVertical: 4,
  },
  namaMatkul: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111',
  },
  detailJadwal: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  emptyBox: {
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  emptyText: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
});