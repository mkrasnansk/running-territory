import { Tabs } from "expo-router";
import { ImageBackground, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import IconComponent from "../../src/components/IconComponent";
import { useAssets } from "expo-asset";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "../../src/store/store";

const image = { uri: "/assets/bg1.svg" };
const TabsLayout = () => {
  const [assets] = useAssets([require("assets/bg1.svg")]);
  const [imgSrc, setImgSrc] = useState(null);
  useEffect(() => {
    assets && setImgSrc(assets[0]);
  }, [assets]);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <View className="flex-1">
            <ImageBackground
              style={styles.image}
              source={image}
              resizeMode="cover"
            >
              <Tabs
                screenOptions={{
                  tabBarActiveTintColor: "#17f1ac",
                  tabBarInactiveTintColor: "#b1f5df",
                  headerShown: false,
                  tabBarStyle: {
                    height: 75,
                    backgroundColor: "#178a65",
                  },
                  tabBarLabelStyle: {
                    fontSize: 15,
                    fontWeight: "bold",
                    marginBottom: 10,
                  },
                }}
              >
                <Tabs.Screen
                  name="power"
                  options={{
                    animation: "flip",
                    tabBarLabel: "Power",
                    title: "power",
                    tabBarIcon: (color) => (
                      <IconComponent
                        name="faStar"
                        size={24}
                        color={color.color}
                      />
                    ),
                  }}
                />
                <Tabs.Screen
                  name="me"
                  options={{
                    tabBarLabel: "Me",
                    title: "me",
                    tabBarIcon: (color) => (
                      <IconComponent
                        name="faHeart"
                        size={24}
                        color={color.color}
                      />
                    ),
                  }}
                />
                <Tabs.Screen
                  name="activities"
                  options={{
                    tabBarLabel: "Activities",
                    title: "activities",
                    tabBarIcon: (color) => (
                      <IconComponent
                        name="faRectangleList"
                        size={24}
                        color={color.color}
                      />
                    ),
                  }}
                />
                <Tabs.Screen
                  name="detail"
                  options={{
                    tabBarLabel: "activities/detail",
                    title: "activity detail",
                  }}
                />
              </Tabs>
              <StatusBar backgroundColor="#178a65" />
            </ImageBackground>
          </View>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default TabsLayout;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    justifyContent: "center",
    zIndex: 3000,
  },
  text: {
    color: "white",
    fontSize: 42,
    lineHeight: 84,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "#000000c0",
  },
});
