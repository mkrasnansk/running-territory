import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
const PowerTab = () => {
	return (
		<View className="flex-1 justify-center items-center">
			<Header name="My body Power" />
			<View className="flex-1 justify-center ">
				<Text>PowerTab</Text>
			</View>
		</View>
	);
};
export default PowerTab;
