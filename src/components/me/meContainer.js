import React from "react";
import { Text, View } from "react-native";
import StravaDataContainer from "../stravaDataContainer";

export const MeContainer = () => {
	return (
		<View className="flex-1 justify-center items-center w-full">
			<StravaDataContainer/>
		</View>
	);
};
