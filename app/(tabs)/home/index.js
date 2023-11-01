import { Stack } from "expo-router";
import { Text, View } from "react-native";
const HomeTab = () => {
	return (
		<>
			<Stack.Screen options={{ headerShown: true, title: "Home" }} />
			<View className="flex-1 justify-center ">
				<Text>HOOM</Text>
			</View>
		</>
	);
};
export default HomeTab;
