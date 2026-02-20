import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

import favicon from './assets/favicon.png';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.rowContainer}>
        <Image source={favicon} style={styles.logo} />
        
        <View style={styles.textWrapper}>
          <Text style={styles.textStyle}>Fala meu bro</Text>
          <Text>Oi Felipe Campos</Text>
        </View>

        <Image source={favicon} style={styles.logo} />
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
    fontSize: 18,
  },
});
