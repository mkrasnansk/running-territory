import { Stack } from "expo-router";
import React from "react";
export const Header = ({ name }) => {
  return (
    <Stack.Screen
      headerTitleStyle={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
      options={{
        headerShown: true,
        title: name,
        headerStyle: {
          backgroundColor: "#178a65",
          align: "center",
        },
        headerTitleStyle: {
          color: "#17f1ac",
          fontWeight: "bold",
        },
      }}
    />
  );
};

// backgroundColor: "#fdfaf1",
// backgroundColor: "#eed053",
// backgroundColor: "#3b3f66",
// backgroundColor: "#bab4a6",

// backgroundColor: "#ebe6d7",
// backgroundColor: "#ddcb91",
// backgroundColor: "#b34b47",
// backgroundColor: "#8b714c",
