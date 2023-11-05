import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
import { MeContainer } from "../../../src/components/me/meContainer";
const MeTab = () => {
	return (
		<View className="flex-1 justify-center items-center w-full ">
			<Header name="My stats" />
			<MeContainer />
		</View>
	);
};
export default MeTab;
