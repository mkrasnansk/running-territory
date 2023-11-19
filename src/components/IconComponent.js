import * as brands from "@fortawesome/free-brands-svg-icons";
import * as iconsRegular from "@fortawesome/free-regular-svg-icons";
import * as iconsSolid from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import React from "react";
import { View } from "react-native";

const IconComponent = ({ name, color, size, iconType, style }) => {
	const icon = iconType === 'isBrand' ? brands[name] : iconType === 'isSolid' ? iconsSolid[name] : iconType === 'isRegular' ? iconsRegular[name] : iconsRegular[name]
	const fallbackIcon = iconsRegular["faCircleQuestion"];

	return (
		<View>
			<FontAwesomeIcon icon={icon ? icon : fallbackIcon} color={color ? color : "#000000"} size={size} style={style} />
		</View>
	);
};

export default IconComponent;
