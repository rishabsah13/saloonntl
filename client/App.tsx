import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme } from 'react-native';
import { BookingProvider } from './src/state/bookingStore';
import HomeScreen from './src/screens/HomeScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import BookingFlowScreen from './src/screens/BookingFlowScreen';
import StaffScreen from './src/screens/StaffScreen';
import MyBookingsScreen from './src/screens/MyBookingsScreen';

export type RootStackParamList = {
  Home: undefined;
  Services: undefined;
  BookingFlow: { preselectedServiceId?: string } | undefined;
  Staff: undefined;
  MyBookings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const scheme = useColorScheme();

  return (
      <BookingProvider>
    <NavigationContainer theme={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Services" component={ServicesScreen} />
        <Stack.Screen name="BookingFlow" component={BookingFlowScreen} /> 
        <Stack.Screen name="Staff" component={StaffScreen} />
        <Stack.Screen name="MyBookings" component={MyBookingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </BookingProvider>
  );
}