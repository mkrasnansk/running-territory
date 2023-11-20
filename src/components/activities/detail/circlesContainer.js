import { View, Text } from 'react-native'
import React from 'react'
import { BubbleItem } from '../bubbleItem'
import { calculateAveragePace } from '../../../helpers/timeFunctions'

export const CirclesContainer = ({ item, elapsedtime, distanceKm }) => {
    return (
        <View className='flex flex-col items-center my-4 space-y-1'>
            <Text className='text-primary font-bold text-lg' >Activity info</Text>
            <View className='flex flex-row space-x-1' >
                <View>
                    <BubbleItem title='Pace' subtitle={calculateAveragePace(elapsedtime, distanceKm)} />
                </View>
                <View>
                    <BubbleItem title='Time' subtitle={elapsedtime} />
                </View>
                <View>
                    <BubbleItem title='Distance' subtitle={distanceKm} />
                </View>

                <View>
                    <BubbleItem title='Cadence' subtitle={item.average_cadence} />
                </View>
            </View>
            <View className='flex flex-row space-x-1' >
                <View>
                    <BubbleItem title='Heartrate' subtitle={item.average_heartrate} />
                </View>
                <View>
                    <BubbleItem title='Elevation high' subtitle={item.elev_high} />
                </View>
                <View>
                    <BubbleItem title='Elevation low' subtitle={item.elev_low} />
                </View>
                <View>
                    <BubbleItem title='Elevation gain' subtitle={item.total_elevation_gain} />
                </View>
            </View>
        </View>
    )
}