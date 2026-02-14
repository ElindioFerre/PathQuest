import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

const MainProgress = ({ steps, goal }) => {
    const percentage = Math.min((steps / goal) * 100, 100);

    return (
        <View style={styles.container}>
            <View style={styles.outerCircle}>
                {/* Simple Progress Ring using border - for a real app, I'd use SVG + Reanimated */}
                <View style={[styles.innerCircle]}>
                    <Text style={styles.stepCount}>{steps.toLocaleString()}</Text>
                    <Text style={styles.goalText}>Meta: {goal.toLocaleString()}</Text>
                    <View style={styles.percentageBadge}>
                        <Text style={styles.percentageText}>{Math.floor(percentage)}%</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginVertical: 30,
    },
    outerCircle: {
        width: 240,
        height: 240,
        borderRadius: 120,
        borderWidth: 12,
        borderColor: Colors.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerCircle: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: Colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
    },
    stepCount: {
        color: Colors.text,
        fontSize: 42,
        fontWeight: '900',
        fontFamily: 'System', // Bold font
    },
    goalText: {
        color: Colors.textMuted,
        fontSize: 16,
        marginTop: 4,
    },
    percentageBadge: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        marginTop: 15,
    },
    percentageText: {
        color: Colors.background,
        fontWeight: 'bold',
        fontSize: 14,
    },
});

export default MainProgress;
