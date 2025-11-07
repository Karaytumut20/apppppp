import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Screens
import OnboardingScreen from './android';
import HomeScreen from './src/screens/HomeScreen';
import CompletedScreen from './src/screens/CompletedScreen';

// Types'../../src/screens/CompletedScreen'
export type RootStackParamList = {
  Onboarding: undefined;
  Home: undefined;
  Completed: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// TR: Uygulama açıldığında profil var mı bak; varsa Home'a, yoksa Onboarding'e
const App: React.FC = () => {
  const [initialRoute, setInitialRoute] = useState<keyof RootStackParamList | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const profile = await AsyncStorage.getItem('user_profile');
        setInitialRoute(profile ? 'Home' : 'Onboarding');
      } catch {
        setInitialRoute('Onboarding');
      }
    })();
  }, []);

  if (!initialRoute) {
    return (
      <View style={{flex:1,alignItems:'center',justifyContent:'center'}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={DefaultTheme}>
      <Stack.Navigator initialRouteName={initialRoute}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ title: 'Welcome' }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Daily Challenge' }} />
        <Stack.Screen name="Completed" component={CompletedScreen} options={{ title: 'Completed' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
