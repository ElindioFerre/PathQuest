import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';
import { Target, Zap, TrendingUp } from 'lucide-react-native';

const MissionItem = ({ title, progress, total, icon, color }) => {
    const Icon = { Target, Zap, TrendingUp }[icon];
    const percent = Math.min((progress / total) * 100, 100);

    return (
        <View style={styles.item}>
            <View style={[styles.iconBox, { backgroundColor: color + '20' }]}>
                <Icon size={20} color={color} />
            </View>
            <View style={styles.content}>
                <View style={styles.row}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.progressText}>{progress}/{total}</Text>
                </View>
                <View style={styles.barBg}>
                    <View style={[styles.barFill, { width: `${percent}%`, backgroundColor: color }]} />
                </View>
            </View>
        </View>
    );
};

const Missions = ({ steps }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.header}>Misiones Diarias</Text>
            <MissionItem
                title="Explorador Matutino"
                progress={steps}
                total={5000}
                icon="Target"
                color={Colors.primary}
            />
            <MissionItem
                title="Quema-Grasas"
                progress={Math.floor(steps * 0.045)}
                total={300}
                icon="Zap"
                color={Colors.secondary}
            />
            <MissionItem
                title="Racha de Pasos"
                progress={5}
                total={7}
                icon="TrendingUp"
                color={Colors.gold}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.surface,
        borderRadius: 24,
        padding: 20,
        marginTop: 20,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    header: {
        color: Colors.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    content: {
        flex: 1,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    title: {
        color: Colors.text,
        fontSize: 14,
        fontWeight: '600',
    },
    progressText: {
        color: Colors.textMuted,
        fontSize: 12,
    },
    barBg: {
        height: 6,
        backgroundColor: Colors.background,
        borderRadius: 3,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        borderRadius: 3,
    },
});

export default Missions;
