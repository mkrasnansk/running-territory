import React from 'react';
import { Dimensions, ScrollView, View } from 'react-native';
import { formatTimeFromSeconds } from '../../../helpers/timeFunctions';
import { CirclesContainer } from './circlesContainer';
import { LapsChart } from './lapsChart';
import { MapContainer } from './mapContainer';
import { StatusDetailContainer } from './statusDetailContainer';
import { ItemDetailInfo } from './itemDetailInfo';

export const DetailContainer = ({ data = [] }) => {

    return (
        <ScrollView>
            {!!data && data.map((item, idx) => {
                const distanceKm = !!item && (item.distance * 0.001).toFixed(2);
                const elapsedtime = formatTimeFromSeconds(item.elapsed_time);
                return (
                    <View key={item.id} className='flex flex-col items-center ' >
                        {idx > 0 && <View className='border border-primary my-6 ' style={{
                            width: Dimensions.get("window").width - 20
                        }} />}
                        <StatusDetailContainer item={item} />
                        <MapContainer start={item.start_latlng} end={item.end_latlng} polyline={item.map.summary_polyline} />
                        <CirclesContainer distanceKm={distanceKm} elapsedtime={elapsedtime} item={item} />
                        <LapsChart item={item} />
                        <ItemDetailInfo id={item.id} />
                    </View>
                )
            })}

        </ScrollView>
    )
}