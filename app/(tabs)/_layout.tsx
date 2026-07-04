import { Tabs } from 'expo-router';
import AnimatedTabIcon from '../../components/AnimatedTabIcon';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#0a5cd8',
        tabBarInactiveTintColor: '#999',
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Ringkasan', tabBarIcon: ({ color, size, focused }) => (<AnimatedTabIcon name="book-outline" color={color} size={size} focused={focused} />) }} />
      <Tabs.Screen name="pertemuan" options={{ title: 'Pertemuan', tabBarIcon: ({ color, size, focused }) => (<AnimatedTabIcon name="list-outline" color={color} size={size} focused={focused} />) }} />
      <Tabs.Screen name="mingguan" options={{ title: 'Mingguan', tabBarIcon: ({ color, size, focused }) => (<AnimatedTabIcon name="calendar-outline" color={color} size={size} focused={focused} />) }} />
    </Tabs>
  );
}