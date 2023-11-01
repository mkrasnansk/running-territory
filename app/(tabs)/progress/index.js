import { Stack } from "expo-router";
import { Text, View } from "react-native";
const ProgressTab = () => {
	return (
		<>
			<Stack.Screen options={{ headerShown: true, title: "Progress" }} />
			<View className="flex-1 justify-center ">
				<Text>ProgressTab</Text>
			</View>
		</>
	);
};
export default ProgressTab;
