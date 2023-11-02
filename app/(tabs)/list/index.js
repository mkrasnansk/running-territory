import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
const ListTab = () => {
	return (
		<View className="flex-1 justify-center items-center">
			<Header name="List" />
			<View className="flex-1 justify-center ">
				<Text>List</Text>
			</View>
		</View>
	);
};
export default ListTab;
