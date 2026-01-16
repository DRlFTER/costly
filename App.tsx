import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { View, ActivityIndicator } from 'react-native';

import { HomeScreen } from './src/screens/HomeScreen';

import './global.css';

export default function App() {
  const [fontsLoaded] = useFonts({
    'SamsungSharpSans-Regular': require('./assets/fonts/SamsungSharpSans-Regular.ttf'),
    'SamsungSharpSans-Medium': require('./assets/fonts/SamsungSharpSans-Medium.ttf'),
    'SamsungSharpSans-Bold': require('./assets/fonts/SamsungSharpSans-Bold.ttf'),
  });

  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#000000',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <HomeScreen />
    </SafeAreaProvider>
  );
}
