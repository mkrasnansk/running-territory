import React from "react";
import { Pressable, Text } from "react-native";
import IconComponent from "./IconComponent";
import { View } from "react-native";
import { getContrastColor } from "../helpers/colorFunctions";
import { TouchableOpacity } from "react-native";
export const ButtonStyled = ({ icon, iconType, iconSize, text, cb, color }) => {
  return (
    <TouchableOpacity
      className="p-4 rounded-md "
      onPress={cb}
      style={{ backgroundColor: color }}
    >
      <View className='flex flex-row items-center justify-stretch '>
        {!!icon &&
          <View className='mr-4 ' >
            <IconComponent
              iconType={iconType}
              name={icon}
              size={iconSize}
              color={getContrastColor(color)}
            />
          </View>
        }
        <Text className="font-bold " style={{ color: getContrastColor(color) }}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
};
