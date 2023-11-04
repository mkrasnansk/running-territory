import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
const ActivitiesTab = () => {
	return (
		<View className="flex-1 justify-center items-center">
			<Header name="List of activities" />
			<View className="flex-1 justify-center ">
				<Text>ActivitiesTab</Text>
			</View>
		</View>
	);
};
export default ActivitiesTab;
