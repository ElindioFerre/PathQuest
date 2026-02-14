/**
 * Step calculation logic and formulas
 */

/**
 * Calculate distance in kilometers
 * @param {number} steps - Total steps
 * @param {number} heightCm - User height in cm (default 170)
 * @returns {number} Distance in km
 */
export const calculateDistance = (steps, heightCm = 170) => {
    // Average stride length is roughly height * 0.413 for women and 0.415 for men
    const strideLengthMeters = (heightCm * 0.414) / 100;
    const distanceMeters = steps * strideLengthMeters;
    return Number((distanceMeters / 1000).toFixed(2));
};

/**
 * Calculate calories burned
 * @param {number} steps - Total steps
 * @param {number} weightKg - User weight in kg (default 70)
 * @returns {number} Calories burned
 */
export const calculateCalories = (steps, weightKg = 70) => {
    // Approximation: 0.04 - 0.05 calories per step
    // More accurate: MET value for walking * weight * time
    // Simplified for app:
    const calPerStep = (weightKg / 70) * 0.045;
    return Math.floor(steps * calPerStep);
};

/**
 * Estimate exercise time in minutes
 * @param {number} steps - Total steps
 * @returns {number} Time in minutes
 */
export const estimateTime = (steps) => {
    // Average pace: 100 steps per minute
    return Math.floor(steps / 100);
};

/**
 * Gamification: Calculate Level from total steps
 * Level 1: 0-5k
 * Level 2: 5k-15k
 * ... Exponential increase
 * @param {number} totalSteps 
 * @returns {Object} { level, progressToNext }
 */
export const calculateLevel = (totalSteps) => {
    const base = 5000;
    const multiplier = 1.5;

    let level = 1;
    let stepsForCurrentLevel = 0;
    let stepsForNextLevel = base;

    while (totalSteps >= stepsForNextLevel) {
        stepsForCurrentLevel = stepsForNextLevel;
        level++;
        stepsForNextLevel = Math.floor(stepsForNextLevel + base * Math.pow(multiplier, level - 1));
    }

    const progress = (totalSteps - stepsForCurrentLevel) / (stepsForNextLevel - stepsForCurrentLevel);

    return {
        level,
        stepsForCurrentLevel,
        stepsForNextLevel,
        progress: progress > 1 ? 1 : progress
    };
};
