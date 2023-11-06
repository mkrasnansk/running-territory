import React from 'react'
import { Text, View } from 'react-native'

export const BubbleItem = ({ title, subtitle }) => {
    return (
        <View className=" flex items-center justify-center ">
            <View className="rounded-full border-2 border-primary  ">
                <View
                    className="flex flex-col items-center justify-center"
                    style={{ width: 58, height: 58 }}
                >
                    <Text className="text-xs">{title}</Text>
                    <Text className="font-bold color-primary text-xs">
                        {subtitle}
                    </Text>
                </View>
            </View>
        </View>
    )
}