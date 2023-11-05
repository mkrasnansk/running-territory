import { View, Text } from "react-native";
import React from "react";

export const ActivityItem = ({ data }) => {
  return (
    <View className="w-full bg-secondary p-2 rounded-md mb-2">
      <Text>{data.name}</Text>
      <Text>Type: {data.sport_type}</Text>
      <Text>distance: {data.distance}</Text>
      <Text>max hr: {data.max_heartrate}</Text>
      <Text>total elevation: {data.total_elevation_gain}</Text>
    </View>
  );
};
