import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

import { Login, Signup, Home, Habits, Progress } from './screens';

import { User } from './types';
import { onAuthStateChange } from './services/firebase/auth';

const Stack = createNativeStackNavigator();

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  Home: undefined;
  Habits: undefined;
  Progress: undefined;
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChange((user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {user ? (
          // Authenticated screens
          <>
            <Stack.Screen
              name="Home"
              options={{
                title: 'Habitat',
                headerRight: () => (
                  <View style={{ flexDirection: 'row' }}>
                    {/* Add navigation buttons here later */}
                  </View>
                ),
              }}
            >
              {(props) => <Home {...props} user={user as User} />}
            </Stack.Screen>
            <Stack.Screen
              name="Habits"
              options={{ title: 'My Habits' }}
            >
              {(props) => <Habits {...props} user={user as User} />}
            </Stack.Screen>
            <Stack.Screen
              name="Progress"
              options={{ title: 'Progress' }}
            >
              {(props) => <Progress {...props} user={user as User} />}
            </Stack.Screen>
          </>
        ) : (
          // Authentication screens
          <>
            <Stack.Screen
              name="Login"
              options={{ headerShown: false }}
            >
              {(props) => (
                <Login
                  {...props}
                  onLogin={setUser}
                  onNavigateToSignup={() => props.navigation.navigate('Signup')}
                />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="Signup"
              options={{ headerShown: false }}
            >
              {(props) => (
                <Signup
                  {...props}
                  onSignup={setUser}
                  onNavigateToLogin={() => props.navigation.navigate('Login')}
                />
              )}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
});
