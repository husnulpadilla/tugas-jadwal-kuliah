// App.js
// Entry point aplikasi. Menghubungkan 3 halaman:
// 1. Ringkasan Mata Kuliah (map)
// 2. Daftar Pertemuan (FlatList)
// 3. Jadwal Mingguan (SectionList)
//
// Navigasi dibuat sederhana dengan tab di bagian bawah (tanpa dependency
// tambahan seperti React Navigation) supaya project mudah dijalankan.
// Jika ingin pakai React Navigation, tinggal ganti bagian render tab ini.

import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';

import RingkasanMatkul from './screens/RingkasanMatkul';
import DaftarPertemuan from './screens/DaftarPertemuan';
import JadwalMingguan from './screens/JadwalMingguan';

const TABS = [
  { key: 'ringkasan', label: 'Ringkasan', component: RingkasanMatkul },
  { key: 'pertemuan', label: 'Pertemuan', component: DaftarPertemuan },
  { key: 'mingguan', label: 'Mingguan', component: JadwalMingguan },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('ringkasan');

  const ActiveComponent = TABS.find((t) => t.key === activeTab).component;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        <ActiveComponent />
      </View>

      <View style={styles.tabBar}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tabItem, activeTab === tab.key && styles.tabItemActive]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text style={[styles.tabLabel, activeTab === tab.key && styles.tabLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    backgroundColor: '#fff',
  },
  tabItem: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  tabItemActive: {
    borderTopWidth: 2,
    borderTopColor: '#0a5cd8',
  },
  tabLabel: {
    fontSize: 12,
    color: '#888',
  },
  tabLabelActive: {
    color: '#0a5cd8',
    fontWeight: '700',
  },
});