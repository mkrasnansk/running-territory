import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { calculateAveragePace, formatTimeFromSeconds } from '../../../helpers/timeFunctions';

export const DetailContainer = ({ data }) => {
    console.log(data);


    return (
        <ScrollView>
            {data.map((item, idx) => {
                const distanceKm = !!item && (item.distance * 0.001).toFixed(2);
                const elapsedtime = formatTimeFromSeconds(item.elapsed_time);
                return (
                    <View key={item.id} className='flex-1  items-center ' >
                        {idx > 0 && <View className='border m-2 w-full' ></View>}
                        <View className='flex flex-row' >
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Activity type</Text>
                                <Text className='text-active font-bold text-lg' >{item.sport_type}</Text>
                            </View>
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Activity name</Text>
                                <Text className='text-active font-bold text-lg' >{item.name}</Text>
                            </View>
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Athlets count</Text>
                                <Text className='text-active font-bold text-lg' >{item.athlete_count}</Text>
                            </View>
                        </View>
                        <View className='flex flex-row' >
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Average cadence</Text>
                                <Text className='text-active font-bold text-lg' >{item.average_cadence}</Text>
                            </View>
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Average heartrate</Text>
                                <Text className='text-active font-bold text-lg' >{item.average_heartrate}</Text>
                            </View>
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Average temp</Text>
                                <Text className='text-active font-bold text-lg' >{item.average_temp}</Text>
                            </View>
                        </View>
                        <View className='flex flex-row' >
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Elevation high</Text>
                                <Text className='text-active font-bold text-lg' >{item.elev_high}</Text>
                            </View>
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Elevation low</Text>
                                <Text className='text-active font-bold text-lg' >{item.elev_low}</Text>
                            </View>
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Elevation total gain</Text>
                                <Text className='text-active font-bold text-lg' >{item.total_elevation_gain}</Text>
                            </View>
                        </View>
                        <View className='flex flex-row' >
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Flagged activity</Text>
                                <Text className='text-active font-bold text-lg' >{item.flagged ? 'Discvalificate' : 'Activity OK'}</Text>
                            </View>
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Kudos activity</Text>
                                <Text className='text-active font-bold text-lg' >{item.kudos_count}</Text>
                            </View>
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Trainer activity</Text>
                                <Text className='text-active font-bold text-lg' >{item.trainer ? 'Yes' : 'No'}</Text>
                            </View>
                        </View>
                        <View className='flex flex-row' >
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Activity pace</Text>
                                <View className='flex-row justify-center items-center' >
                                    <Text className='text-active font-bold text-lg' >{calculateAveragePace(elapsedtime, distanceKm)} </Text>
                                    <Text className='text-xs font-normal text-inactive' >km/min</Text>
                                </View>
                            </View>
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Activity time</Text>
                                <Text className='text-active font-bold text-lg' >{elapsedtime}</Text>
                            </View>
                            <View className='p-3 m-1 bg-primary rounded flex flex-col items-center justify-center'>
                                <Text className='text-inactive' >Activity distance</Text>
                                <View className='flex-row justify-center items-center' >
                                    <Text className='text-active font-bold text-lg' >{distanceKm}</Text>
                                    <Text className='text-xs font-normal text-inactive ml-1' >km</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                )
            })}

        </ScrollView>
    )
}