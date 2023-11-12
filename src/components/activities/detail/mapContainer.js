import React from 'react';
import MapView, { Polyline } from 'react-native-maps';
import { useSelector } from 'react-redux';
import { decodePolyline } from '../../../helpers/mapsFunctions';

const google_maps_key = process.env.REACT_APP_GOOGLE_MAPS_KEY

export const MapContainer = ({ start, end, polyline }) => {
    const colors = useSelector(state => state.colors)
    const origin = { latitude: start[0], longitude: start[1] };
    const destination = { latitude: end[0], longitude: end[1] };
    return (
        <MapView className='w-full bg-secondary' style={{ height: 400 }} initialRegion={{
            latitude: start[0],
            longitude: start[1],
            latitudeDelta: 0.014,
            longitudeDelta: 0.010,
        }}>
            <Polyline
                coordinates={decodePolyline(polyline)}
                strokeColor={colors.primary}
                strokeWidth={5}
            />
        </MapView>
    )
}