import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { calculateAveragePace, formatTimeFromSeconds } from '../../../helpers/timeFunctions';
import { BubbleItem } from '../bubbleItem';
import { MapContainer } from './mapContainer';

export const DetailContainer = ({ data }) => {

    return (
        <ScrollView>
            {data.map((item, idx) => {
                const distanceKm = !!item && (item.distance * 0.001).toFixed(2);
                const elapsedtime = formatTimeFromSeconds(item.elapsed_time);
                return (
                    <View key={item.id} className='flex flex-col items-center ' >
                        {idx > 0 && <View className='border m-2 w-full' ></View>}
                        <View className='flex flex-row absolute z-10' >
                            <View className='px-1 m-1 border-4 border-secondary rounded flex flex-col items-center justify-center'>
                                <Text className='text-secondary font-bold text-lg' >{item.name}</Text>
                            </View>
                            <View className={'px-1 m-1 border-4 border-secondary  rounded flex flex-col items-center justify-center'}>
                                <Text className={item.flagged ? 'text-strava font-bold text-lg' : 'text-secondary font-bold text-lg'} >{item.flagged ? 'Discvalificate' : 'Activity OK'}</Text>
                            </View>
                            <View className='px-1 m-1 border-4 border-secondary rounded flex flex-col items-center justify-center'>
                                <Text className='text-secondary font-bold text-lg' >Likes {item.kudos_count}</Text>
                            </View>
                        </View>
                        <View className='flex flex-row' >
                            <MapContainer start={item.start_latlng} end={item.end_latlng} polyline={item.map.summary_polyline} />
                        </View>
                        <View className='flex flex-row space-x-1' >
                            <View>
                                <BubbleItem title='Pace' subtitle={calculateAveragePace(elapsedtime, distanceKm)} size={100} />
                            </View>
                            <View>
                                <BubbleItem title='Time' subtitle={elapsedtime} size={100} />
                            </View>
                            <View>
                                <BubbleItem title='Distance' subtitle={distanceKm} size={100} />
                            </View>
                        </View>
                        <View className='flex flex-row space-x-1' >
                            <View>
                                <BubbleItem title='Cadence' subtitle={item.average_cadence} size={100} />
                            </View>
                            <View>
                                <BubbleItem title='Heartrate' subtitle={item.average_heartrate} size={100} />
                            </View>
                        </View>
                        <View className='flex flex-row space-x-1' >
                            <View>
                                <BubbleItem title='Elevation high' subtitle={item.elev_high} size={100} />
                            </View>
                            <View>
                                <BubbleItem title='Elevation low' subtitle={item.elev_low} size={100} />
                            </View>
                            <View>
                                <BubbleItem title='Elevation gain' subtitle={item.total_elevation_gain} size={100} />
                            </View>
                        </View>
                    </View>
                )
            })}

        </ScrollView>
    )
}