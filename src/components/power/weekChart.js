import { View, Text, Dimensions } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux'
import { getDaysBetweenDates, getLastWeekDates } from '../../helpers/timeFunctions'
import { BarChart, LineChart } from 'react-native-chart-kit'

export const WeekChart = () => {
    const fill = useSelector(state => state.colors)
    const activities = useSelector(state => state.activities.data)

    const { lastMonday, lastSunday, currentMonday } = getLastWeekDates();
    let lastWeekDaysActivity = activities.filter(e => e.start_date_local >= lastMonday && e.start_date_local <= lastSunday)
    let dayData = getDaysBetweenDates(lastMonday, lastSunday)

    const weekArr = dayData.map((day, idx) => {
        const matchingDays = lastWeekDaysActivity.filter((matchDate) => matchDate.start_date_local.split('T')[0] === day.split('T')[0]);

        const val = matchingDays.reduce((accumulator, currentValue) => {
            return accumulator + Number(currentValue.distance);
        }, 0);
        return val
    })
    console.log(weekArr);
    const data = {
        labels: ['po', 'ut', 'st', 'št', 'pia', 'so', 'ne'],
        datasets: [
            {
                data: weekArr
            }
        ]
    }

    return (
        <View className='w-full flex-1 items-center'>
            <BarChart
                data={data}
                width={Dimensions.get("window").width - 20} 
                height={220}
                yAxisLabel=""
                yAxisSuffix="km"
                yAxisInterval={1} // optional, defaults to 1
                chartConfig={{
                    backgroundColor: fill.primary,
                    backgroundGradientFrom: fill.primary,
                    backgroundGradientTo: fill.secondary,
                    decimalPlaces: 2, // optional, defaults to 2dp
                    color: (opacity = 1) => fill.active,
                    labelColor: (opacity = 1) => fill.inactive,
                    style: {
                        borderRadius: 16,
                    },
                    propsForDots: {
                        r: "6",
                        strokeWidth: "2",
                        stroke: fill.primary
                    }
                }}
                bezier
                style={{
                    marginVertical: 8,
                    borderRadius: 16
                }}
            />
        </View>
    )
}
