import { View } from "react-native";
import { PowerContainer } from "../../../src/components/power/powerContainer";
import { Header } from "../../../src/components/tabs/header";
const PowerTab = () => {
	return (
		<View className="flex-1 justify-center items-center">
			<Header name="My body Power" />
			<PowerContainer />
		</View>
	);
};
export default PowerTab;
