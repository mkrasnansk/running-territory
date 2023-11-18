import { View, Text } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { hexToRgbaHelper } from '../../../helpers/colorFunctions';

export const LapsChart = () => {
    const colors = useSelector(state => state.colors)
    const dataa = {
        labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        datasets: [
            {
                data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                color: (opacity = 1) => hexToRgbaHelper(colors.active, opacity), // optional
                strokeWidth: 4 // optional
            }
        ],
        legend: ["Min per km"] // optional
    };
    const chartConfig = {
        backgroundGradientFrom: colors.primary,
        backgroundGradientTo: colors.secondary,
        backgroundGradientToOpacity: 0.1,
        color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
        strokeWidth: 2, // optional, default 3
        barPercentage: 0.5,
        useShadowColorFromDataset: false, // optional
        labelColor: () => colors.inactive,
        style:{
            height:400
        }
    };

    return (
        <View className='w-full flex-1 items-center'>
            <LineChart
                data={dataa}
                width={Dimensions.get("window").width}
                height={256}
                chartConfig={chartConfig}
                bezier
            />
        </View>
    )
}