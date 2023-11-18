import { View, Text } from 'react-native'
import React from 'react'
import { BubbleItem } from '../bubbleItem'
import { calculateAveragePace } from '../../../helpers/timeFunctions'

export const CirclesContainer = ({ item, elapsedtime, distanceKm }) => {
    return (
        <View className='flex flex-col items-center my-4'>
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
}