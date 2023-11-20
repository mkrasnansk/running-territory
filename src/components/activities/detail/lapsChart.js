import axios from 'axios';
import React, { useEffect, useState, useCallback } from 'react';
import { Dimensions, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useDispatch, useSelector } from 'react-redux';
import { hexToRgbaHelper } from '../../../helpers/colorFunctions';
import { setDetails } from '../../../store/features/activities/detailsSlice';

export const LapsChart = ({ item }) => {
    const dispatch = useDispatch()
    const localAccess = useSelector((state) => state.access.token);
    const colors = useSelector((state) => state.colors);
    const detailLaps = useSelector(state => state.activitiesDetails.data)
    const [lapsdata, setLapsdata] = useState()


    const fetchLaps = async () => {
        const data = await axios.get(`https://www.strava.com/api/v3/activities/${item.id}?include_all_efforts`, {
            headers: {
                'Authorization': `Bearer ${localAccess}`
            }
        })
        console.log(data, 'fetch');
        dispatch(setDetails({ id: item.id, data: data }))
    }

    useCallback(
      () => {
        const hasDetail = detailLaps.find(e => e.id === item.id)
        setLapsdata(hasDetail)
      },
      [detailLaps],
    )
    

    useEffect(() => {
        console.log(lapsdata, 'lapsdata');
        const hasDetail = detailLaps.find(e => e.id === item.id)
        console.log(detailLaps, 'detailLaps', hasDetail, 'hasDetail');
        !!hasDetail ? setLapsdata(hasDetail) : fetchLaps()
    }, [])


    const dataa = {
        labels: lapsdata?.data?.data?.laps && lapsdata.data.data.laps.map(e => {
            let casNaKm = 60 / (e.average_speed * 3.6);
            let minuty = Math.floor(casNaKm);
            let sekundy = Math.round((casNaKm - minuty).toFixed(2) * 60);
            return (`${minuty}.${sekundy}`)
        }),
        datasets: [
            {
                data: lapsdata?.data?.data?.laps && lapsdata.data.data.laps.map(e => {
                    let pace = e.average_speed * 3.6
                    return pace
                }),
                color: (opacity = 1) => hexToRgbaHelper(colors.active, opacity), // optional
                strokeWidth: 4 // optional
            }
        ],
        legend: ["Pace per laps"] // optional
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
    };

    return (
        <View className='w-full flex flex-col items-center space-y-4'>
            <View>
                {!!lapsdata && <LineChart
                    data={dataa}
                    width={Dimensions.get("window").width}
                    height={200}
                    chartConfig={chartConfig}
                    bezier
                />}
            </View>
        </View>
    )
}