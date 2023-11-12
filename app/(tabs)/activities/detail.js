import React from 'react'
import { View } from 'react-native'
import { DetailContainer } from '../../../src/components/activities/detail/detailContainer'
import { Header } from '../../../src/components/tabs/header'

const ActivityDetailView = () => {
    return (
        <View className="flex-1">
            <Header name="Detail activity" />
            <DetailContainer />
        </View>
    )
}
export default ActivityDetailView