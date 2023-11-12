export const decodePolyline = (polyline) => {
    const polylinePoints = require('@mapbox/polyline').decode(polyline);
    return polylinePoints.map(point => ({
        latitude: point[0],
        longitude: point[1],
    }));
};