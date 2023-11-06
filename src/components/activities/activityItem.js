import React from "react";
import { View } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import {
  calculateAveragePace,
  formatTimeFromSeconds
} from "../../helpers/timeFunctions";
import { BubbleItem } from "./bubbleItem";
import { DescribeItem } from "./describeItem";

export const ActivityItem = ({ data }) => {
  const distanceKm = (data.distance * 0.001).toFixed(2);
  const elapsedtime = formatTimeFromSeconds(data.elapsed_time);
  const pacetime = calculateAveragePace(elapsedtime, distanceKm)
  const arrBuble = [{ title: 'min/km', subtitle: pacetime }, { title: 'time', subtitle: elapsedtime }, { title: 'km', subtitle: distanceKm }]
  
  const handleTouch = () => {
    console.log(data);
    console.log(elapsedtime);
    console.log(distanceKm);
  };


  return (
    <TouchableOpacity onPress={handleTouch}>
      <View className="bg-secondary p-2 rounded-md mb-2 flex flex-row">
        <View className="w-2/5">
          <DescribeItem dateStr={data.start_date_local} typeActivity={data.type} hr={data.average_heartrate} elevation={data.total_elevation_gain} />
        </View>
        {
          arrBuble.map((buble, idx) => {
            return (
              <View key={idx} className="w-1/5">
                <BubbleItem title={buble.title} subtitle={buble.subtitle} />
              </View>
            )
          })
        }
      </View>
    </TouchableOpacity>
  );
};
