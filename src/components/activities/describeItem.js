import { View, Text } from 'react-native'
import React from 'react'
import IconComponent from '../IconComponent'
import { formatDateToLocalSlovak } from '../../helpers/timeFunctions'

export const DescribeItem = ({ dateStr, typeActivity, hr, elevation }) => {
    const type = () => {
        switch (typeActivity) {
            case 'Run':
                return 'faPersonRunning'
            default:
                return 'faStopwatch20'
        }
    }

    return (
        <View className=" flex flex-row items-center  ">

            <View className='w-2/3 flex space-y-1'>
                <Text className='text-xs' >{formatDateToLocalSlovak(dateStr)}</Text>
                {/* <Text>{typeActivity}</Text> */}

                {/* <IconComponent
                isSolid
                name='faPersonBiking'
                size={24}
            />
            <IconComponent
                isSolid
                name='faPersonWalking'
                size={24}
            />
            <IconComponent
                isSolid
                name='faPersonSwimming'
                size={24}
            />
            <IconComponent
                isSolid
                name='faStopwatch20'
                size={24}
            /> */}
                <View className='flex flex-row space-x-1 items-center'>
                    <IconComponent
                        name={'faHeart'}
                        size={16}
                    />
                    <Text className='text-xs'>{hr.toFixed(0)}</Text>
                </View>
                <View className='flex flex-row space-x-1 items-center'>
                    <IconComponent
                        isSolid
                        name={'faArrowUpRightDots'}
                        size={16}
                    />
                    <Text className='text-xs'>{elevation}</Text>
                </View>
            </View>
            <View className='w-1/3'>
                <IconComponent
                    isSolid
                    name={type()}
                    size={24}
                />
            </View>

        </View>

    )
}