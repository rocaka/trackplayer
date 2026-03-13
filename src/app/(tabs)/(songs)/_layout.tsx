import { View ,Text} from "react-native";
import {defaultStyles} from "../../../styles";
import { Stack } from "expo-router";
import { StackScreensWithSearchBar} from "../../constants/layout";
import { color } from "../../constants/tokens";
const SongsScreenLayout = () => {
  return (
    <View style={defaultStyles.container}>
      <Stack>
         <Stack.Screen name="index"  options={{
            ...StackScreensWithSearchBar,
            headerTitle:'Songs',
         }}/>
      </Stack>
    </View>
  );
};

export default SongsScreenLayout;