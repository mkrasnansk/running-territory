import { View, Text } from 'react-native'
import React from 'react'

export const StatusDetailContainer = ({ item }) => {
    return (
        <View className='flex flex-row items-center justify-center bg-primary w-full p-2' >
            <View className='px-2 m-1 border-2 border-light rounded flex flex-col items-center justify-center'>
                <Text className='text-light font-bold text-lg' >{item.name}</Text>
            </View>
            <View className={'px-2 m-1 border-2 border-light  rounded flex flex-col items-center justify-center'}>
                <Text className={item.flagged ? 'text-strava font-bold text-lg' : 'text-light font-bold text-lg'} >{item.flagged ? 'Discvalificate' : 'Activity OK'}</Text>
            </View>
            <View className='px-2 m-1 border-2 border-light rounded flex flex-col items-center justify-center'>
                <Text className='text-light font-bold text-lg' >Likes {item.kudos_count}</Text>
            </View>
        </View>
    )
}