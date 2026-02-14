import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@pathquest_data';

const DEFAULT_DATA = {
    totalSteps: 0,
    dailyGoal: 10000,
    level: 1,
    currentLevelSteps: 0,
    streak: 0,
    lastLoginDate: null,
    mapProgress: {
        routeId: 'nyc',
        distanceWalked: 0,
        completedRoutes: []
    },
    unlockedBadges: []
};

export const loadUserData = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        if (jsonValue != null) {
            const savedData = JSON.parse(jsonValue);
            // Merge with default to ensure new fields (like mapProgress) exist if they were added later
            return { ...DEFAULT_DATA, ...savedData };
        }
        return DEFAULT_DATA;
    } catch (e) {
        console.error("Error loading data", e);
        return DEFAULT_DATA;
    }
};

export const saveUserData = async (data) => {
    try {
        const jsonValue = JSON.stringify(data);
        await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (e) {
        console.error("Error saving data", e);
    }
};

export const updateSteps = async (newSteps) => {
    const currentData = await loadUserData();
    const updatedData = { ...currentData, totalSteps: currentData.totalSteps + newSteps };
    await saveUserData(updatedData);
    return updatedData;
};

// Check for daily streak logic
export const checkStreak = async () => {
    const data = await loadUserData();
    const today = new Date().toISOString().split('T')[0];

    if (data.lastLoginDate !== today) {
        // Evaluate if streak continues
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        let newStreak = data.streak;
        if (data.lastLoginDate === yesterdayStr) {
            newStreak += 1;
        } else if (data.lastLoginDate && data.lastLoginDate < yesterdayStr) {
            newStreak = 1; // Broken streak, reset to 1
        } else {
            if (newStreak === 0) newStreak = 1; // First day
        }

        const newData = { ...data, streak: newStreak, lastLoginDate: today };
        await saveUserData(newData);
        return newStreak;
    }
    return data.streak;
};
