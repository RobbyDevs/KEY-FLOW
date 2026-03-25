import { ScrollView, StyleSheet, View } from 'react-native';
import StatusCard from '../components/cards/status';
import BottomBar from '../components/navbars/bottombar';
import TopBar from '../components/navbars/topbar';
import { labs } from '../data/labs';
import { estilo } from './styles';

export default function Index() {
  return (
    <View style={styles.container}>
      <TopBar/>

      <ScrollView
        style={estilo.panel}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {labs.map((item) => (
          <StatusCard props={item.id}>
          
          </StatusCard>
        ))}
      </ScrollView>

      <BottomBar />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 10,
  },
});