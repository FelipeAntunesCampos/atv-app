import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';

import favicon from './assets/favicon.png';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.rowContainer}>
        <AntDesign name="menu" size={24} color="black" />
        
        <View style={styles.textWrapper}>
          <Text style={styles.textStyle}>Fala meu bro</Text>
          <Text>Oi Felipe Campos</Text>
        </View>

        <Ionicons name="person-outline" size={24} color="black" />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  textWrapper: {
    marginHorizontal: 15,
    alignItems: 'center',
  },
  textStyle: {
    fontWeight: 'bold',
    fontSize: 17,
  },
});
