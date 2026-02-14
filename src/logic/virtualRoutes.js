export const VIRTUAL_ROUTES = [
    {
        id: 'nyc',
        name: 'Aventura en Nueva York',
        description: 'Recorre la gran manzana desde Central Park.',
        startCoords: { latitude: 40.785091, longitude: -73.968285 }, // Central Park
        landmarks: [
            { name: 'Times Square', distanceKm: 2 },
            { name: 'Empire State', distanceKm: 4 },
            { name: 'Brooklyn Bridge', distanceKm: 8 },
        ]
    },
    {
        id: 'paris',
        name: 'París Romántico',
        description: 'Camina desde la Torre Eiffel por el Sena.',
        startCoords: { latitude: 48.8584, longitude: 2.2945 }, // Eiffel Tower
        landmarks: [
            { name: 'Arco del Triunfo', distanceKm: 2 },
            { name: 'Museo del Louvre', distanceKm: 4 },
            { name: 'Catedral de Notre Dame', distanceKm: 5 },
        ]
    },
    {
        id: 'tokyo',
        name: 'Luces de Tokyo',
        description: 'Desde el cruce de Shibuya hacia el futuro.',
        startCoords: { latitude: 35.6595, longitude: 139.7004 }, // Shibuya Crossing
        landmarks: [
            { name: 'Parque Yoyogi', distanceKm: 1.5 },
            { name: 'Torre de Tokio', distanceKm: 4 },
            { name: 'Palacio Imperial', distanceKm: 6 },
        ]
    },
    {
        id: 'inca',
        name: 'Camino del Inca',
        description: 'La ruta mística hacia Machu Picchu.',
        startCoords: { latitude: -13.1631, longitude: -72.5450 }, // Machu Picchu Town
        landmarks: [
            { name: 'Puente Ruinas', distanceKm: 2 },
            { name: 'Intipata', distanceKm: 5 },
            { name: 'Wiñay Wayna', distanceKm: 8 },
        ]
    },
];
