import React from 'react'
import { Dimensions, Text, View } from 'react-native'
import { BarChart } from 'react-native-chart-kit'
import { getDaysBetweenDates, getLastWeekDates } from '../../helpers/timeFunctions'

export const WeekChart = ({data, colors}) => {

    const { lastMonday, lastSunday, currentMonday } = getLastWeekDates();
    let lastWeekDaysActivity = data.filter(e => e.start_date_local >= lastMonday && e.start_date_local <= lastSunday)
    let dayData = getDaysBetweenDates(lastMonday, lastSunday)

    const weekArr = dayData.map((day, idx) => {
        const matchingDays = lastWeekDaysActivity.filter((matchDate) => matchDate.start_date_local.split('T')[0] === day.split('T')[0]);

        const val = matchingDays.reduce((accumulator, currentValue) => {
            return accumulator + Number(currentValue.distance);
        }, 0);
        return (val / 1000).toFixed(2)
    })
    const chardata = {
        labels: ['po', 'ut', 'st', 'št', 'pia', 'so', 'ne'],
        datasets: [
            {
                data: weekArr
            }
        ]
    }

    return (
        <View className='w-full flex-1 items-center'>
            <Text className='font-bold text-lg text-primary' >Last Week activity</Text>
            <BarChart
                data={chardata}
                width={Dimensions.get("window").width - 20}
                height={220}
                yAxisLabel=""
                yAxisSuffix="km"
                yAxisInterval={1} // optional, defaults to 1
                chartConfig={{
                    backgroundColor: colors.primary,
                    backgroundGradientFrom: colors.primary,
                    backgroundGradientTo: colors.secondary,
                    decimalPlaces: 2, // optional, defaults to 2dp
                    color: (opacity = 1) => colors.active,
                    labelColor: (opacity = 1) => colors.inactive,
                    style: {
                    },
                    propsForDots: {
                        r: "6",
                        strokeWidth: "2",
                        stroke: colors.primary
                    }
                }}
                bezier
                style={{
                    borderRadius: 8,
                }}
            />
        </View>
    )
}
