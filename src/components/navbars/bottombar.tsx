import { Text, View } from 'react-native';
import { estilo } from "./styles";

export default function BottomBar() {
  return (
    <View style={estilo.bottombar}>
      <Text style={estilo.text}>Home</Text>
    </View>
  );
}
