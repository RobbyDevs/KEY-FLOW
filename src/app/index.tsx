import { Feather } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const DATA = [
  { id: 1, title: 'Alimentos', locked: false },
  { id: 2, title: 'Agropecuária', locked: false },
  { id: 3, title: 'Engenharia de Software', locked: true },
  { id: 4, title: 'Hardware', locked: false },
  { id: 5, title: 'Informática', locked: false },
];

export default function StatusScreen() {
  return (
    <View style={styles.container}>
      
      {/* Navbar Superior */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Feather name="arrow-left" size={40} color="#000"/>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>STATUS</Text>

        <TouchableOpacity>
          <Feather name="plus" size={40} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Painel com Cards */}
      <ScrollView
        style={styles.panel}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {DATA.map((item) => (
          <TouchableOpacity key={item.id} style={styles.card}>
            <Text style={styles.cardText}>{item.title}</Text>

            <View style={styles.cardRight}>
              <Image
                source={
                  item.locked
                    ? require('../../assets/images/ChaveLabOn64px.png')
                    : require('../../assets/images/ChaveLabOff64px.png')
                }
                style={styles.iconImage}
              />

              <Feather name="chevron-right" size={20} color="#000" />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Navbar Inferior */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.floatingButton}>
          <Feather name="book-open" size={40} color="#000000" />
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9D9D9',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 50,
    paddingHorizontal: 20,
  },

  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
  },

  panel: {
    marginTop: 20,
    backgroundColor: '#D9D9D9',
    paddingHorizontal: 15,
  },

  card: {
    backgroundColor: '#F2F2F2',
    height: "25%",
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

  cardText: {
    fontSize: 24,
    fontWeight: '400',
    fontFamily: "poppins",
    width: 200
  },

  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  iconImage: {
    width: 45,
    height: 45,
    resizeMode: 'contain',
  },

  bottomBar: {
    position: 'absolute',
    bottom: 60,
    width: '100%',
    alignItems: 'center',
  },

  floatingButton: {
    width: 60,
    height: 60,
    backgroundColor: '#777',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
});