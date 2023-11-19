import { View, Text } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux'

export const MeProfileContainer = () => {
    const activities = useSelector(state => state.activities.data)
    return (
        <View>
            <Text>Stored last activities {activities.length}</Text>
        </View>
    )
}