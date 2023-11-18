import { View, Text } from 'react-native'
import React from 'react'
import { ContributionGraph } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { getDaysBetweenDates } from '../../helpers/timeFunctions';
import { hexToRgbaHelper } from '../../helpers/colorFunctions'
import { router } from 'expo-router';

export const MonthChart = ({ data, colors }) => {

    const currentDate = new Date();

    let lasDay = new Date(currentDate);
    lasDay.setDate(currentDate.getDate() - 52);
    let datas = getDaysBetweenDates(lasDay, new Date(currentDate))

    const commitsData = datas.map((day, idx) => {
        const matchingDays = data.filter((matchDate) => matchDate.start_date_local.split('T')[0] === day.split('T')[0]);

        const val = matchingDays.reduce((accumulator, currentValue) => {
            return accumulator + Number(currentValue.distance);
        }, 0);
        return { date: day.split('T')[0], count: Number((val / 1000).toFixed(2)), data: matchingDays }
    })
    const handlePressDay = (e) => {
        console.log(e);
        !!e.data && e.data.length && router.push({ pathname: `power/${e.date}`, params: { dataId: e.data.map(e => e.id), count: e.count, date: e.date } });
    }

    return (
        <View className='w-full flex-1 items-center'>
            <Text className='font-bold text-lg text-primary' >Last Months activities</Text>
            <ContributionGraph
                values={commitsData}
                endDate={new Date()}
                getMonthLabelSize={20}
                numDays={65}
                width={Dimensions.get("window").width - 20}
                height={300}
                chartConfig={{
                    decimalPlaces: 2,
                    color: (opacity = 1) => hexToRgbaHelper(colors.active, opacity > 0.15 ? 0.9 : opacity),
                    backgroundGradientFrom: colors.primary,
                    backgroundGradientTo: colors.secondary,
                    labelColor: () => colors.inactive,
                }}
                bezier
                squareSize={30}
                gutterSize={3}
                showOutOfRangeDays={false}
                onDayPress={handlePressDay}
                style={{
                    borderRadius: 8,
                }}
            />
        </View>
    )
}