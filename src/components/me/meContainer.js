import React, { useEffect, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import IconComponent from "../IconComponent";
import StravaDataContainer from "../stravaDataContainer";
import { MeProfileContainer } from "./meProfileContainer";
import axios from "axios";
import { setToken } from "../../store/features/auth/accessSlice";
import { checkNewActivities } from "../../helpers/stravaDataFunctions";
import { setActivities } from "../../store/features/activities/activitiesSlice";

const id = process.env.REACT_APP_STRAVA_ID;
const secret = process.env.REACT_APP_STRAVA_SECRET;

export const MeContainer = () => {
	const [settings, setSettings] = useState(false)
	const color = useSelector(state => state.colors)
	const localRefresh = useSelector((state) => state.access.refresh);
	const activities = useSelector((state) => state.activities.data);
	const dispatch = useDispatch();

	const handlePressSettings = () => {
		console.log('prees');
		setSettings(!settings)
	}
	const refreshStrava = async () => {
		console.log("refresh");
		const oauthUrl = `https://www.strava.com/oauth/token?client_id=${id}&client_secret=${secret}&refresh_token=${localRefresh}&grant_type=refresh_token`;

		const authCall = await axios.post(oauthUrl);
		dispatch(setToken(authCall.data.access_token));

		const activitiesCall = await axios.get(
			`https://www.strava.com/api/v3/athlete/activities?access_token=${authCall.data.access_token}`
		);

		const newsActivities = checkNewActivities(activitiesCall.data, activities)

		dispatch(setActivities(newsActivities))
	};
	useEffect(() => {
		// refreshStrava() // TOTO TREBA ZAPNUT PRI BUILDE
	}, [])


	return (
		<View className="flex-1 justify-center items-center w-full">
			<View className='flex h-1/6 flex-col items-center justify-center'>
				<TouchableOpacity onPress={handlePressSettings}>
					<IconComponent
						iconType={'isSolid'}
						name={'faGear'}
						size={30}
						color={color.primary}
					/>
				</TouchableOpacity>
			</View>
			<View className='flex h-5/6 flex-col items-center '>
				{settings ? <StravaDataContainer /> : <MeProfileContainer />}
			</View>
		</View>
	);
};
