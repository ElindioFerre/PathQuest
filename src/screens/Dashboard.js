import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    SafeAreaView,
    TouchableOpacity
} from 'react-native';
import { Pedometer } from 'expo-sensors';
import { Colors } from '../theme/colors';
import MainProgress from '../components/MainProgress';
import StatCard from '../components/StatCard';
import Missions from '../components/Missions';
import {
    calculateDistance,
    calculateCalories,
    estimateTime,
    calculateLevel
} from '../logic/calculators';
import { Trophy, Zap, Map as MapIcon, ChevronRight, Flame } from 'lucide-react-native';
import { loadUserData, updateSteps, checkStreak } from '../logic/storage';

const Dashboard = ({ navigation }) => {
    const [isPedometerAvailable, setIsPedometerAvailable] = useState('checking');
    const [pastStepCount, setPastStepCount] = useState(0);
    const [currentStepCount, setCurrentStepCount] = useState(0);
    const [dailyGoal, setDailyGoal] = useState(10000);

    // Persisted Data State
    const [streak, setStreak] = useState(0);
    const [storedTotalSteps, setStoredTotalSteps] = useState(0);

    // Load persisted data on mount
    useEffect(() => {
        const loadData = async () => {
            const streakVal = await checkStreak();
            setStreak(streakVal);
            const data = await loadUserData();
            setStoredTotalSteps(data.totalSteps);
        };
        loadData();
    }, []);

    useEffect(() => {
        let subscription;
        const subscribe = async () => {
            const isAvailable = await Pedometer.isAvailableAsync();
            setIsPedometerAvailable(String(isAvailable));

            if (isAvailable) {
                const end = new Date();
                const start = new Date();
                start.setHours(0, 0, 0, 0);

                try {
                    const pastSteps = await Pedometer.getStepCountAsync(start, end);
                    if (pastSteps) {
                        setPastStepCount(pastSteps.steps);
                    }
                } catch (e) {
                    console.error("No se pudieron cargar los pasos anteriores", e);
                }

                subscription = Pedometer.watchStepCount(result => {
                    setCurrentStepCount(result.steps);
                });
            }
        };

        subscribe();
        return () => subscription && subscription.remove();
    }, []);

    // Update storage when steps change significantly (throttling could be added here)
    useEffect(() => {
        if (currentStepCount > 0) {
            // In a real app we would be careful not to double count
            // preventing complexity, we'll just save the total session steps when unmounting or periodically
            // For this MVP, we are not implementing complex background sync yet.
        }
    }, [currentStepCount]);

    const totalSessionSteps = pastStepCount + currentStepCount;
    // For now, we display Session Steps to be safe
    const displaySteps = totalSessionSteps;

    const distance = calculateDistance(displaySteps);
    const calories = calculateCalories(displaySteps);
    const time = estimateTime(displaySteps);
    const { level, progress } = calculateLevel(displaySteps);

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Header / Level Bar */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Hola, Caminante</Text>
                        <Text style={styles.subGreeting}>¡Sigue así!</Text>
                    </View>
                    <View style={styles.headerBadges}>
                        <View style={[styles.badge, styles.streakBadge]}>
                            <Flame color={Colors.secondary} size={14} fill={Colors.secondary} />
                            <Text style={styles.streakText}> {streak}</Text>
                        </View>
                        <View style={[styles.badge, styles.levelBadge]}>
                            <Text style={styles.levelText}>NV. {level}</Text>
                        </View>
                    </View>
                </View>

                {/* Level Progress Bar */}
                <View style={styles.levelBarContainer}>
                    <View style={[styles.levelBarFill, { width: `${progress * 100}%` }]} />
                </View>

                {/* Main Step Counter */}
                <MainProgress steps={displaySteps} goal={dailyGoal} />

                {/* Stats Grid */}
                <View style={styles.statsGrid}>
                    <View style={styles.statsRow}>
                        <StatCard
                            icon="Zap"
                            label="Calorías"
                            value={calories}
                            unit="kcal"
                            color={Colors.secondary}
                        />
                        <StatCard
                            icon="Navigation"
                            label="Distancia"
                            value={distance}
                            unit="km"
                            color={Colors.primary}
                        />
                    </View>
                    <View style={[styles.statsRow, { marginTop: 12 }]}>
                        <StatCard
                            icon="Timer"
                            label="Tiempo"
                            value={time}
                            unit="min"
                            color={Colors.accent}
                        />
                        <StatCard
                            icon="Trophy"
                            label="Racha"
                            value={streak}
                            unit="días"
                            color={Colors.gold}
                        />
                    </View>
                </View>

                {/* Missions System */}
                <Missions steps={displaySteps} />

                {/* Innovation Card: Virtual Map Preview */}
                <TouchableOpacity
                    style={styles.mapCard}
                    onPress={() => navigation.navigate('Mapa', { distanceWalked: distance })}
                >
                    <View style={styles.mapCardHeader}>
                        <MapIcon color={Colors.primary} size={24} />
                        <Text style={styles.mapCardTitle}>Tu viaje actual</Text>
                    </View>
                    <Text style={styles.mapCardDesc}>
                        Has caminado {distance}km. {"\n"}
                        ¡Equivale a caminar desde tu inicio hasta el próximo Hito!
                    </Text>
                    <View style={styles.mapCardFooter}>
                        <Text style={styles.mapCardAction}>Ver en mapa real</Text>
                        <ChevronRight color={Colors.primary} size={20} />
                    </View>
                </TouchableOpacity>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    container: {
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    headerBadges: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
    },
    greeting: {
        color: Colors.text,
        fontSize: 24,
        fontWeight: 'bold',
    },
    subGreeting: {
        color: Colors.textMuted,
        fontSize: 16,
    },
    levelBadge: {
        backgroundColor: Colors.surface,
        borderColor: Colors.gold,
    },
    streakBadge: {
        backgroundColor: Colors.surface,
        borderColor: Colors.secondary,
    },
    streakText: {
        color: Colors.secondary,
        fontWeight: 'bold',
        fontSize: 14,
    },
    levelText: {
        color: Colors.gold,
        fontWeight: 'bold',
    },
    levelBarContainer: {
        height: 8,
        backgroundColor: Colors.surface,
        borderRadius: 4,
        width: '100%',
        marginBottom: 20,
        overflow: 'hidden',
    },
    levelBarFill: {
        height: '100%',
        backgroundColor: Colors.gold,
    },
    statsGrid: {
        marginBottom: 24,
    },
    statsRow: {
        flexDirection: 'row',
    },
    mapCard: {
        backgroundColor: Colors.surface,
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    mapCardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    mapCardTitle: {
        color: Colors.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    mapCardDesc: {
        color: Colors.textMuted,
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 16,
    },
    mapCardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: Colors.border,
        paddingTop: 12,
    },
    mapCardAction: {
        color: Colors.primary,
        fontWeight: '600',
    },
});

export default Dashboard;
