import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';
import * as LucideIcons from 'lucide-react-native';

const StatCard = ({ icon, label, value, unit, color }) => {
    const Icon = LucideIcons[icon];

    return (
        <View style={styles.container}>
            <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
                <Icon color={color} size={20} />
            </View>
            <View>
                <Text style={styles.label}>{label}</Text>
                <View style={styles.valueRow}>
                    <Text style={styles.value}>{value}</Text>
                    <Text style={styles.unit}>{unit}</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.surface,
        borderRadius: 20,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginHorizontal: 6,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    label: {
        color: Colors.textMuted,
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    valueRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    value: {
        color: Colors.text,
        fontSize: 18,
        fontWeight: 'bold',
    },
    unit: {
        color: Colors.textMuted,
        fontSize: 12,
        marginLeft: 4,
    },
});

export default StatCard;
