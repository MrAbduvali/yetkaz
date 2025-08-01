import { Slot } from "expo-router";
import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const _Layout = () => {
  return (
    <SafeAreaView>
      <Text>Aauth layout</Text>
      <Slot />
    </SafeAreaView>
  );
};

export default _Layout;
