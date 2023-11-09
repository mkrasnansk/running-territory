import { View, Text } from 'react-native'
import React from 'react'
import { WeekChart } from './weekChart'

export const PowerContainer = () => {
    return (
        <View className="flex-1  items-center w-full">
            <WeekChart />
        </View>
    )
}