import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import CoolButton from './components/CoolButton';
import Header from './components/Header';
import Body from './components/Body';



export default function App() {
  function startCalculation() {
    console.log('Működik......')
  }
  return (
    <View style={styles.container}>
      <Header />
      <Body />

      <CoolButton 
        title="Mehet"
        onPress = {startCalculation}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fd9191',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
