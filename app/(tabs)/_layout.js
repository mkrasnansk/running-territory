import { Tabs } from "expo-router";
import Icon from "react-native-vector-icons/FontAwesome";
import { View } from "react-native";

const TabsLayout = () => {
	return (
		<Tabs screenOptions={{ headerShown: false }}>
			<Tabs.Screen
				name="progress"
				options={{
					tabBarLabel: "progress",
					title: "progress",
					tabBarIcon: () => <Icon name="star" size={30} />,
				}}
			/>
			<Tabs.Screen
				name="home"
				options={{
					tabBarLabel: "home",
					title: "home",
					tabBarIcon: () => <Icon name="home" size={30} />,
				}}
			/>
			<Tabs.Screen
				name="list"
				options={{
					tabBarLabel: "list",
					title: "list",
					tabBarIcon: () => <Icon name="list" size={30} />,
				}}
			/>
		</Tabs>
	);
};
export default TabsLayout;
