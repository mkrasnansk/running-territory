import { Stack } from "expo-router";
import { Text, View } from "react-native";
const ListTab = () => {
	return (
		<>
			<Stack.Screen options={{ headerShown: true, title: "List" }} />
			<View className="flex-1 justify-center ">
				<Text>List</Text>
			</View>
		</>
	);
};
export default ListTab;
