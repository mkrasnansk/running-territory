import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { WeekChart } from './weekChart'
import { useSelector } from 'react-redux'
import { MonthChart } from './monthChart'
import { ActualEffortChart } from './actualEffortChart'

export const PowerContainer = () => {
    const colors = useSelector(state => state.colors)
    const activities = useSelector(state => state.activities.data)
    return (
        <ScrollView className='w-full' >
            <View className="flex flex-col space-y-4 ">
                <View className='flex-none'>
                    <WeekChart data={activities} colors={colors} />
                </View>
                <View className='flex-none'>
                    <MonthChart data={activities} colors={colors} />
                </View>
                <View className='flex-none mb-2'>
                    <ActualEffortChart data={activities} colors={colors} />
                </View>
            </View>
        </ScrollView>
    )
}