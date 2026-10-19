import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Ruta técnica temporal de ME-17: solo confirma que el entorno arranca.
export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <Text accessibilityRole="header" style={styles.text}>
        VecindApp Seguro — entorno móvil preparado
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  text: {
    fontSize: 18,
    textAlign: 'center',
  },
});
