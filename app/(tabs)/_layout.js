import { Tabs } from "expo-router";
import IconComponent from "../../src/components/IconComponent";
import { StatusBar, View } from "react-native";

const TabsLayout = () => {
	return (
		<View className="flex-1">
			<StatusBar backgroundColor="#fdfaf1" />
			<Tabs
				screenOptions={{
					tabBarActiveTintColor: "#3b3f66",
					headerShown: false,
					tabBarStyle: {
						height: 75,
						color: "#bab4a6",
						backgroundColor: "#fdfaf1",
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
						tabBarIcon: (color) => <IconComponent name="faStar" size={24} color={color.color} />,
					}}
				/>
				<Tabs.Screen
					name="home"
					options={{
						tabBarLabel: "Home",
						title: "home",
						tabBarIcon: (color) => <IconComponent name="faHeart" size={24} color={color.color} />,
					}}
				/>
				<Tabs.Screen
					name="list"
					options={{
						tabBarLabel: "List",
						title: "list",
						tabBarIcon: (color) => <IconComponent name="faRectangleList" size={24} color={color.color} />,
					}}
				/>
			</Tabs>
		</View>
	);
};
export default TabsLayout;
