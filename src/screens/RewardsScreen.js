import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { Colors } from '../theme/colors';
import { Award, Star, Flame, Footprints, Medal } from 'lucide-react-native';

const REWARDS = [
    { id: '1', title: 'Primeros Pasos', desc: 'Camina 3,000 pasos en un día', icon: 'Footprints', color: '#60A5FA', reached: true },
    { id: '2', title: 'Explorador Urbano', desc: 'Camina 7,000 pasos', icon: 'Medal', color: '#F87171', reached: true },
    { id: '3', title: 'Atleta de Hierro', desc: 'Camina 15,000 pasos', icon: 'Flame', color: '#FB923C', reached: false },
    { id: '4', title: 'Maratonista Virtual', desc: 'Llega a 42km totales', icon: 'Star', color: '#FACC15', reached: false },
    { id: '5', title: 'Leyenda del Camino', desc: 'Llega a 1,000,000 de pasos', icon: 'Award', color: '#A855F7', reached: false },
];

const RewardCard = ({ item }) => {
    const Icon = { Award, Star, Flame, Footprints, Medal }[item.icon];

    return (
        <View style={[styles.rewardCard, !item.reached && styles.lockedReward]}>
            <View style={[styles.iconBox, { backgroundColor: item.color + '20' }]}>
                <Icon color={item.reached ? item.color : '#475569'} size={32} />
            </View>
            <View style={styles.rewardContent}>
                <Text style={[styles.rewardTitle, !item.reached && styles.lockedText]}>{item.title}</Text>
                <Text style={styles.rewardDesc}>{item.desc}</Text>
            </View>
            {!item.reached && (
                <View style={styles.lockBadge}>
                    <Text style={styles.lockText}>BLOQUEADO</Text>
                </View>
            )}
        </View>
    );
};

const RewardsScreen = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Tus Trofeos</Text>
                <Text style={styles.subtitle}>Has desbloqueado 2 de 15 logros</Text>
            </View>

            <FlatList
                data={REWARDS}
                keyExtractor={item => item.id}
                renderItem={({ item }) => <RewardCard item={item} />}
                contentContainerStyle={styles.list}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        padding: 24,
    },
    title: {
        color: Colors.text,
        fontSize: 28,
        fontWeight: 'bold',
    },
    subtitle: {
        color: Colors.textMuted,
        fontSize: 16,
        marginTop: 4,
    },
    list: {
        padding: 16,
    },
    rewardCard: {
        backgroundColor: Colors.surface,
        borderRadius: 20,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    lockedReward: {
        opacity: 0.6,
        borderColor: 'transparent',
    },
    iconBox: {
        width: 60,
        height: 60,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    rewardContent: {
        flex: 1,
    },
    rewardTitle: {
        color: Colors.text,
        fontSize: 18,
        fontWeight: 'bold',
    },
    lockedText: {
        color: '#94A3B8',
    },
    rewardDesc: {
        color: Colors.textMuted,
        fontSize: 14,
        marginTop: 2,
    },
    lockBadge: {
        backgroundColor: '#334155',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    lockText: {
        color: '#94A3B8',
        fontSize: 10,
        fontWeight: 'bold',
    },
});

export default RewardsScreen;
