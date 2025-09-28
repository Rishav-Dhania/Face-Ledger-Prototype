import '@/global.css';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  const scheme = useColorScheme();

  const isDark = scheme === 'dark';

  const tabBarBackground = isDark ? '#000' : '#fff';
  const activeColor = isDark ? '#fff' : '#000';
  const inactiveColor = isDark ? '#888' : '#888';

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: tabBarBackground,
          borderTopColor: isDark ? '#222' : '#ccc',
        },
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
      }}
    >
      <Tabs.Screen
        name="dashboard_teacher"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ focused, color }) => (
            <FontAwesome
              name="home"
              size={24}
              color={color}
              style={{ opacity: focused ? 1 : 0.4 }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="mark_attendance"
        options={{
          title: 'Mark Attendance',
          tabBarIcon: ({ focused, color }) => (
            <MaterialCommunityIcons
              name="human-greeting-variant"
              size={24}
              color={color}
              style={{ opacity: focused ? 1 : 0.4 }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name="person-sharp"
              size={24}
              color={color}
              style={{ opacity: focused ? 1 : 0.4 }}
            />
          ),
        }}
      />
    </Tabs>
  );
}
