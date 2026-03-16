import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';

// Màn hình tạm 1
function HomeScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>📚 Thư viện bài học</Text>
    </View>
  );
}

// Màn hình tạm 2
function AIScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>🤖 Gia sư Gemini AI</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName = route.name === 'Study' ? 'book' : 'chatbubbles';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#2f95dc',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Study" component={HomeScreen} options={{ title: 'Học tập' }} />
        <Tab.Screen name="AI Assistant" component={AIScreen} options={{ title: 'Gia sư AI' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  text: { fontSize: 20, fontWeight: 'bold' }
});