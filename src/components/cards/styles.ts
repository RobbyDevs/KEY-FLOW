import { StyleSheet } from "react-native";

export const estilo = StyleSheet.create({
    
card: {
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    // sombra
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },

  texto: {
    fontSize: 16,
    fontWeight: '600',
  },

  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  iconImage: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },

})