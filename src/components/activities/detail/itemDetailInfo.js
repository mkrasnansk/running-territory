import React, { useCallback, useEffect, useState } from 'react'
import { Text, View } from 'react-native'
import { useSelector } from 'react-redux'
import { InfoEffort, InfoSegments, InfoSplits } from './infoEffort'

export const ItemDetailInfo = ({ id }) => {
    const detailLaps = useSelector(state => state.activitiesDetails.data)
    const [detailData, setDetailData] = useState(detailLaps.find(e => e.id === id))
    const [efforts, setEfforts] = useState([])
    const [segments, setSegments] = useState([])
    const [splits, setSplits] = useState([])

    useCallback(
        () => {
            setEfforts(detailData.data.data.best_efforts)
            setSegments(detailData.data.data.segment_efforts)
            setSplits(detailData.data.data.splits_metric)
        },
        [detailData],
    )

    useEffect(() => {
        console.log(detailLaps, 'detailDatadetailData');
        const detail = detailLaps.find(e => e.id === id)
        console.log(detail, ' dettaiiiils');
        setDetailData(detail)
        //ZREJME SETNE SPRAVNE DATA AZ DALSI RENDER
    }, [detailLaps])


    return !!detailData && (
        <View className='flex flex-col items-center my-4 space-y-1'>
            <View className='flex flex-row  space-x-6' >
                <View className='flex  space-y-1' >
                    <Text className='text-primary font-bold text-lg text-center' >Best eforts</Text>
                    {!!efforts && efforts.length && <InfoEffort data={efforts} />}
                </View>
                <View className='flex  space-y-1' >
                    <Text className='text-primary font-bold text-lg  text-center' >Segments</Text>
                    {!!segments && segments.length && <InfoSegments data={segments} />}
                </View>
                <View className='flex  space-y-1' >
                    <Text className='text-primary font-bold text-lg text-center' >Splits</Text>
                    {!!splits && splits.length && <InfoSplits data={splits} />}
                </View>
            </View>
        </View>
    )
}