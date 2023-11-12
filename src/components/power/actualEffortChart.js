import { View, Text, Dimensions } from 'react-native'
import React from 'react'
import { LineChart } from 'react-native-chart-kit'
import { hexToRgbaHelper } from '../../helpers/colorFunctions';
import { getDaysBetweenDates, getMonthDates } from '../../helpers/timeFunctions';

export const ActualEffortChart = ({ data, colors }) => {

    const year = new Date().getFullYear()
    const monthArr = getMonthDates(year, data)

    const dataa = {
        labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        datasets: [
            {
                data: monthArr,
                color: (opacity = 1) => hexToRgbaHelper(colors.active, opacity), // optional
                strokeWidth: 4 // optional
            }
        ],
        legend: ["Km per month"] // optional
    };
    const chartConfig = {
        backgroundGradientFrom: colors.primary,
        backgroundGradientTo: colors.secondary,
        backgroundGradientToOpacity: 0.5,
        color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
        strokeWidth: 2, // optional, default 3
        barPercentage: 0.5,
        useShadowColorFromDataset: false, // optional
        labelColor: () => colors.inactive,
    };

    const handlePressMonth = (e) => {
        console.log(e, 'handlePressMonth');
    }
    return (
        <View className='w-full flex-1 items-center'>
            <Text className='font-bold text-lg text-primary' >Year effort</Text>
            <LineChart
                data={dataa}
                width={Dimensions.get("window").width - 20}
                height={256}
                chartConfig={chartConfig}
                bezier
                style={{
                    borderRadius: 8
                }}
                onDayPress={handlePressMonth}
            />
        </View>
    )
}