import { View, Text } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router';
import { Header } from '../../../src/components/tabs/header';
import { formatDateToLocalSlovak } from '../../../src/helpers/timeFunctions';
import { DetailContainer } from '../../../src/components/activities/detail/detailContainer';
import { useSelector } from 'react-redux';

const DetailDate = () => {
    const e = useLocalSearchParams();
    const activities = useSelector(state => state.activities.data)
    const ids = e.dataId.split(',')

    const dayActivities = ids.map(id =>  activities.find(e => e.id === Number(id)))

    return (
        <View className="flex-1 justify-center items-center">
            <Header name={`Detail activities: ${formatDateToLocalSlovak(e.date)}`} />
            <DetailContainer data={dayActivities} />
        </View>
    )
}
export default DetailDate
