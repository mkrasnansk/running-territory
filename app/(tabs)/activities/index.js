import { Text, View } from "react-native";
import { Header } from "../../../src/components/tabs/header";
import { ActivitiesContainer } from "../../../src/components/activities/activitiesContainer";

const ActivitiesTab = () => {
  return (
    <View className="flex-1">
      <Header name="List of activities" />
      <ActivitiesContainer />
    </View>
  );
};
export default ActivitiesTab;
