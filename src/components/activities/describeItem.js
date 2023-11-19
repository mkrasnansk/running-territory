import { View, Text } from 'react-native'
import React from 'react'
import IconComponent from '../IconComponent'
import { formatDateToLocalSlovak } from '../../helpers/timeFunctions'

export const DescribeItem = ({ dateStr, typeActivity, hr, elevation }) => {
    const type = () => {
        switch (typeActivity) {
            case 'Run':
                return 'faPersonRunning'
            case 'Soccer':
                return 'faFutbol'
            case 'Workout':
                return 'faDumbbell'
            case 'Ride':
                return 'faPersonBiking'
            case 'Swim':
                return 'faPersonSwimming'
            case 'Hike':
                return 'faPersonHiking'
            case 'Walk':
                return 'faPersonWalking'
            default:
                return 'faStopwatch20'
        }
    }

    return (
        <View className=" flex flex-row items-center  ">

            <View className='w-2/3 flex space-y-1'>
                <Text className='text-xs' >{formatDateToLocalSlovak(dateStr)}</Text>
                <Text className='text-xs' >{typeActivity}</Text>

                {!!hr && <View className='flex flex-row space-x-1 items-center'>
                    <IconComponent
                        name={'faHeart'}
                        size={16}
                    />
                    <Text className='text-xs'>{hr.toFixed(0)}</Text>
                </View>}
                <View className='flex flex-row space-x-1 items-center'>
                    <IconComponent
                        iconType={'isSolid'}
                        name={'faArrowUpRightDots'}
                        size={16}
                    />
                    <Text className='text-xs'>{elevation}</Text>
                </View>
            </View>
            <View className='w-1/3'>
                <IconComponent
                    iconType={'isSolid'}
                    name={type()}
                    size={24}
                />
            </View>

        </View>

    )
}