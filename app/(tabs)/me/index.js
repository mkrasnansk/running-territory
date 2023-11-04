import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
import { MeContainer } from "../../../src/components/me/meContainer";
const MeTab = () => {
	return (
		<View className="flex-1 justify-center items-center z-10 " style={{ backgroundColor: "transparent" }}>
			<Header name="My stats" />
			<MeContainer />
		</View>
	);
};
export default MeTab;
