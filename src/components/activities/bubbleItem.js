import React from 'react'
import { Text, View } from 'react-native'

export const BubbleItem = ({ title, subtitle, size = 70 }) => {
    return (
        <View className=" flex items-center justify-center ">
            <View className="rounded-full border-2 border-primary  ">
                <View
                    className="flex flex-col items-center justify-center"
                    style={{ width: size, height: size }}
                >
                    <Text style={{
                        fontSize: size / 7
                    }}>{title}</Text>
                    <Text className="font-bold color-primary " style={{
                        fontSize: size / 6
                    }} >
                        {subtitle}
                    </Text>
                </View>
            </View>
        </View>
    )
}