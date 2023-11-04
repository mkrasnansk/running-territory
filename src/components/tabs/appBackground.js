import { useAssets } from "expo-asset";
import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { useWindowDimensions } from "react-native";
import { Image as ExpoImage } from "expo-image";
export const AppBackground = () => {
	const dimensions = useWindowDimensions();

	const [assets] = useAssets([require("assets/bg1.svg")]);
	const [imgSrc, setImgSrc] = useState(null);
	useEffect(() => {
		assets && setImgSrc(assets[0]);
	}, [assets]);

	const styles = StyleSheet.create({
		image: {
			position: "absolute",
			top: "50%",
			transform: [{ translateY: -(dimensions.height / 4) }],
			width: dimensions.width,
			height: dimensions.width,
		},
	});
	return imgSrc && <ExpoImage style={styles.image} source={imgSrc.localUri} contentFit="cover" transition={1000} />;
};
