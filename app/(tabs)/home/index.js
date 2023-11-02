import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
const HomeTab = () => {
	return (
		<View className="flex-1 justify-center items-center">
			<Header name="Home" />
			<View className="flex-1 justify-center ">
				<Text>HOOM</Text>
			</View>
		</View>
	);
};
export default HomeTab;
