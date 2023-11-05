import React from "react";
import { View, Text, FlatList } from "react-native";
import { useSelector } from "react-redux";
import { ActivityItem } from "./activityItem";

export const ActivitiesContainer = () => {
  const activities = useSelector((state) => state.activities.data);

  return (
    <View className="flex-1 justify-center items-center">
      <Text className="font-bold p-2">Activities</Text>
      <FlatList
        className="flex-1 w-full p-2"
        data={activities}
        renderItem={({ item }) => <ActivityItem data={item} />}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};
