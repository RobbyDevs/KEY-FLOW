import { Feather } from '@expo/vector-icons';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { estilo } from "./styles";

type Props = {
  nome: String,
  disp: boolean;
};

export default function StatusCard({ nome, disp }:any) {
  return (
    <TouchableOpacity key={nome} style={estilo.card}>
      <Text style={estilo.texto}>{nome}</Text>

      <View style={estilo.cardRight}>
        <Image
          source={
            disp
              ? require('../../../assets/images/ChaveLabOn64px.png')
              : require('../../../assets/images/ChaveLabOff64px.png')
          }
          style={estilo.iconImage}
        />

        <Feather name="chevron-right" size={20} color="#000" />
      </View>
    </TouchableOpacity>

  );
}
