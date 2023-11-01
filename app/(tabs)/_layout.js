import { Tabs } from "expo-router";
import Icon from "react-native-vector-icons/FontAwesome";
import { View } from "react-native";

const TabsLayout = () => {
	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: "red",
				headerShown: false,
				tabBarStyle: {
					height: 75,
				},
				tabBarLabelStyle: {
					fontSize: 15,
					fontWeight: "bold",
					marginBottom: 10,
				},
			}}
		>
			<Tabs.Screen
				name="progress"
				options={{
					tabBarLabel: "Progress",
					title: "progress",
					tabBarIcon: (color) => <Icon name="star" size={30} color={color} />,
				}}
			/>
			<Tabs.Screen
				name="home"
				options={{
					tabBarLabel: "Home",
					title: "home",
					tabBarIcon: (color) => <Icon name="home" size={30} color={color} />,
				}}
			/>
			<Tabs.Screen
				name="list"
				options={{
					tabBarLabel: "List",
					title: "list",
					tabBarIcon: (color) => <Icon name="list" size={30} color={color} />,
				}}
			/>
		</Tabs>
	);
};
export default TabsLayout;
