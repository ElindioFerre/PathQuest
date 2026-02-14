import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import * as Font from 'expo-font';
import { Colors } from './src/theme/colors';
import Dashboard from './src/screens/Dashboard';
import MapScreen from './src/screens/MapScreen';
import RewardsScreen from './src/screens/RewardsScreen';
import { Home, Map, Trophy, Settings } from 'lucide-react-native';

const Tab = createBottomTabNavigator();

export default function App() {
    const [fontsLoaded, setFontsLoaded] = useState(false);

    useEffect(() => {
        async function loadFonts() {
            // Load any custom fonts if needed
            setFontsLoaded(true);
        }
        loadFonts();
    }, []);

    if (!fontsLoaded) return null;

    return (
        <NavigationContainer>
            <StatusBar style="light" />
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarStyle: {
                        backgroundColor: Colors.surface,
                        borderTopColor: Colors.border,
                        borderTopWidth: 1,
                        height: 90,
                        paddingBottom: 30,
                        paddingTop: 10,
                    },
                    tabBarActiveTintColor: Colors.primary,
                    tabBarInactiveTintColor: Colors.textMuted,
                    tabBarIcon: ({ color, size }) => {
                        let iconName;
                        if (route.name === 'Inicio') iconName = Home;
                        else if (route.name === 'Mapa') iconName = Map;
                        else if (route.name === 'Logros') iconName = Trophy;
                        else iconName = Settings;

                        const Icon = iconName;
                        return <Icon color={color} size={24} />;
                    },
                })}
            >
                <Tab.Screen name="Inicio" component={Dashboard} />
                <Tab.Screen name="Mapa" component={MapScreen} />
                <Tab.Screen name="Logros" component={RewardsScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}
