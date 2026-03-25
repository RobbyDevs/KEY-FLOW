import { Text, View } from 'react-native';
import { estilo } from "./styles";

export default function TopBar() {
  return (
    <View style={estilo.topbar}>
      <Text style={estilo.text}>KEY FLOW</Text>
    </View>
  );
}

