import { Text, Pressable } from "react-native";

export const ButtonStyled = ({ text, cb }) => {
  return (
    <Pressable
      className="p-4 rounded-md bg-strava flex flex-row items-center justify-center"
      onPress={cb}
    >
      <Text className="font-bold text-light">{text}</Text>
    </Pressable>
  );
};
