import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text } from 'react-native';

const Stack = createNativeStackNavigator();

// Placeholder screens
const HomeScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1A73E8' }}>
      HealthLink AI Mobile
    </Text>
    <Text style={{ marginTop: 10, color: '#666' }}>Coming Soon...</Text>
  </View>
);

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'HealthLink AI' }}
      />
    </Stack.Navigator>
  );
}
