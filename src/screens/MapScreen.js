import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, Image } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { Colors } from '../theme/colors';
import { ArrowLeft, MapPin, Globe } from 'lucide-react-native';
import { calculateCoordinatesAtDistance } from '../logic/mapService';
import { VIRTUAL_ROUTES } from '../logic/virtualRoutes';

const MapScreen = ({ distanceWalked = 8.5, navigation }) => {
    const [selectedRoute, setSelectedRoute] = useState(VIRTUAL_ROUTES[0]);
    const [currentLocation, setCurrentLocation] = useState(VIRTUAL_ROUTES[0].startCoords);

    useEffect(() => {
        // Recalculate position when distance or route changes
        const newCoords = calculateCoordinatesAtDistance(
            selectedRoute.startCoords,
            distanceWalked,
            45 // Bearing always 45deg NE for simplicity in demo
        );
        setCurrentLocation(newCoords);
    }, [distanceWalked, selectedRoute]);

    // Find if we reached any landmark
    const reachedLandmark = selectedRoute.landmarks.filter(l => distanceWalked >= l.distanceKm).pop();
    const nextLandmark = selectedRoute.landmarks.find(l => distanceWalked < l.distanceKm);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
                    <ArrowLeft color={Colors.text} size={24} />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>Mundo Virtual</Text>
                    <Text style={styles.subtitle}>Caminando en: {selectedRoute.name}</Text>
                </View>
            </View>

            {/* Route Selector */}
            <View style={styles.selectorContainer}>
                <FlatList
                    horizontal
                    data={VIRTUAL_ROUTES}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[
                                styles.routePill,
                                selectedRoute.id === item.id && styles.activePill
                            ]}
                            onPress={() => setSelectedRoute(item)}
                        >
                            <Globe size={14} color={selectedRoute.id === item.id ? Colors.background : Colors.textMuted} />
                            <Text style={[
                                styles.routeText,
                                selectedRoute.id === item.id && styles.activeRouteText
                            ]}>
                                {item.name}
                            </Text>
                        </TouchableOpacity>
                    )}
                />
            </View>

            <MapView
                provider={PROVIDER_GOOGLE}
                style={styles.map}
                key={selectedRoute.id} // Force re-render on route change
                initialRegion={{
                    latitude: selectedRoute.startCoords.latitude,
                    longitude: selectedRoute.startCoords.longitude,
                    latitudeDelta: 0.08,
                    longitudeDelta: 0.08,
                }}
                customMapStyle={mapStyle}
            >
                {/* Start Point */}
                <Marker
                    coordinate={selectedRoute.startCoords}
                    title="Inicio"
                    description={selectedRoute.name}
                >
                    <View style={[styles.markerBase, { borderColor: Colors.textMuted }]}>
                        <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.textMuted }} />
                    </View>
                </Marker>

                {/* Current Position */}
                <Marker
                    coordinate={currentLocation}
                    title="Tú estás aquí"
                    description={`Has avanzado ${distanceWalked} km`}
                >
                    <View style={[styles.markerBase, { borderColor: Colors.primary, transform: [{ scale: 1.2 }] }]}>
                        <MapPin color={Colors.primary} size={24} fill={Colors.surface} />
                    </View>
                </Marker>

                <Polyline
                    coordinates={[selectedRoute.startCoords, currentLocation]}
                    strokeColor={Colors.primary}
                    strokeWidth={4}
                    lineDashPattern={[1]}
                />
            </MapView>

            <View style={styles.overlayCard}>
                <View style={styles.cardHeader}>
                    <Text style={styles.overlayLabel}>ESTADO DEL VIAJE</Text>
                    <Text style={styles.distText}>{distanceWalked} km</Text>
                </View>

                {reachedLandmark ? (
                    <View>
                        <Text style={styles.overlayTitle}>¡Pasaste {reachedLandmark.name}!</Text>
                        <Text style={styles.overlayDesc}>
                            Increíble. Estás recorriendo {selectedRoute.name} como un campeón.
                        </Text>
                    </View>
                ) : (
                    <View>
                        <Text style={styles.overlayTitle}>En camino...</Text>
                        <Text style={styles.overlayDesc}>
                            Estás a {distanceWalked} km del punto de partida en {selectedRoute.name}.
                        </Text>
                    </View>
                )}

                {nextLandmark && (
                    <View style={styles.nextStop}>
                        <Text style={styles.nextText}>Siguiente: {nextLandmark.name} ({nextLandmark.distanceKm - distanceWalked} km)</Text>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
};

const mapStyle = [
    { "elementType": "geometry", "stylers": [{ "color": "#242f3e" }] },
    { "elementType": "labels.text.fill", "stylers": [{ "color": "#746855" }] },
    { "elementType": "labels.text.stroke", "stylers": [{ "color": "#242f3e" }] },
    { "featureType": "administrative.locality", "elementType": "labels.text.fill", "stylers": [{ "color": "#d59563" }] },
    { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#38414e" }] },
    { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#17263c" }] }
];

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: Colors.background,
        paddingBottom: 10,
    },
    selectorContainer: {
        paddingLeft: 20,
        paddingBottom: 15,
        backgroundColor: Colors.background,
    },
    routePill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 10,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    activePill: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    routeText: {
        color: Colors.textMuted,
        marginLeft: 6,
        fontWeight: '600',
    },
    activeRouteText: {
        color: Colors.background,
        fontWeight: 'bold',
    },
    backButton: {
        marginRight: 15,
    },
    title: {
        color: Colors.text,
        fontSize: 20,
        fontWeight: 'bold',
    },
    subtitle: {
        color: Colors.textMuted,
        fontSize: 12,
    },
    map: {
        flex: 1,
    },
    markerBase: {
        backgroundColor: Colors.surface,
        padding: 6,
        borderRadius: 20,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    overlayCard: {
        position: 'absolute',
        bottom: 40,
        left: 20,
        right: 20,
        backgroundColor: Colors.surface,
        borderRadius: 24,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 10,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    overlayLabel: {
        color: Colors.primary,
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    distText: {
        color: Colors.text,
        fontWeight: 'bold',
        fontSize: 16,
    },
    overlayTitle: {
        color: Colors.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 6,
    },
    overlayDesc: {
        color: Colors.textMuted,
        fontSize: 14,
        lineHeight: 20,
    },
    nextStop: {
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
    nextText: {
        color: Colors.accent,
        fontSize: 13,
        fontWeight: '600',
    },
});

export default MapScreen;
