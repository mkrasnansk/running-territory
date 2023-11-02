import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
const ProgressTab = () => {
	return (
		<View className="flex-1 justify-center items-center">
			<Header name="Progress" />
			<View className="flex-1 justify-center ">
				<Text>ProgressTab</Text>
			</View>
		</View>
	);
};
export default ProgressTab;
