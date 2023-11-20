import { View, Text } from 'react-native'
import React from 'react'
import { BubbleItem } from '../bubbleItem'
import { formatTimeFromSeconds } from '../../../helpers/timeFunctions'

export const InfoEffort = ({ data }) => {
    return data.map((item, idx) => {
        return (
            <View key={idx}>
                <BubbleItem title={item.name} subtitle={formatTimeFromSeconds(item.elapsed_time)} size={90} />
            </View>
        )
    })
}
export const InfoSegments = ({ data }) => {
    return data.map((item, idx) => {
        return (
            <View key={idx}>
                <BubbleItem title={item.name} subtitle={formatTimeFromSeconds(item.elapsed_time)} size={90} />
            </View>
        )
    })
}
export const InfoSplits = ({ data }) => {
    return data.map((item, idx) => {
        return (
            <View key={idx}>
                <BubbleItem title={`${(item.distance * 0.001).toFixed(2)} km`} subtitle={formatTimeFromSeconds(item.elapsed_time)} size={90} />
            </View>
        )
    })
}