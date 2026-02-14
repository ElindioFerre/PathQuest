import * as Location from 'expo-location';

/**
 * Map and Location Logic
 */

// Simple database of landmarks/destinations - In a real app, this would use a Places API
const VIRTUAL_DESTINATIONS = [
    { name: 'Parque Local', distanceKm: 2, icon: 'tree' },
    { name: 'Estadio Municipal', distanceKm: 5, icon: 'trophy' },
    { name: 'Plaza Central', distanceKm: 10, icon: 'map-pin' },
    { name: 'Monumento Histórico', distanceKm: 15, icon: 'landmark' },
    { name: 'Basílica Popular', distanceKm: 20, icon: 'church' },
    { name: 'Ciudad Vecina', distanceKm: 50, icon: 'city' },
];

/**
 * Find the current virtual "milestone" reached
 */
export const getMilestoneReached = (distanceKm) => {
    const reached = VIRTUAL_DESTINATIONS.filter(d => distanceKm >= d.distanceKm);
    return reached.length > 0 ? reached[reached.length - 1] : null;
};

/**
 * Calculate a point at a distance from start
 * Uses simple approximation for lat/lng
 */
export const calculateCoordinatesAtDistance = (startCoords, distanceKm, bearingDegrees = 0) => {
    const R = 6371; // Earth radius in km
    const d = distanceKm;
    const brng = (bearingDegrees * Math.PI) / 180;

    const lat1 = (startCoords.latitude * Math.PI) / 180;
    const lon1 = (startCoords.longitude * Math.PI) / 180;

    const lat2 = Math.asin(
        Math.sin(lat1) * Math.cos(d / R) +
        Math.cos(lat1) * Math.sin(d / R) * Math.cos(brng)
    );

    const lon2 = lon1 + Math.atan2(
        Math.sin(brng) * Math.sin(d / R) * Math.cos(lat1),
        Math.cos(d / R) - Math.sin(lat1) * Math.sin(lat2)
    );

    return {
        latitude: (lat2 * 180) / Math.PI,
        longitude: (lon2 * 180) / Math.PI,
    };
};

/**
 * Get Near Landmarks using a simple mock or search
 * This would ideally call Google Places or OSM Overpass API
 */
export const getVirtualDestination = async (currentLocation, distanceWalked) => {
    try {
        // 1. Get current city/area name
        let reverseGeocode = await Location.reverseGeocodeAsync({
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude
        });

        const city = reverseGeocode[0]?.city || 'tu ubicación';

        // 2. Find a milestone
        const milestone = getMilestoneReached(distanceWalked);

        if (milestone) {
            return {
                ...milestone,
                originCity: city,
                message: `¡Desde ${city}, ya habrías llegado a ${milestone.name}!`
            };
        }

        return null;
    } catch (e) {
        console.error(e);
        return null;
    }
};
