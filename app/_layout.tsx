import { AuthProvider } from '@/context/userContext';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'react-native';
import 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import "../global.css";

export {
  ErrorBoundary
} from 'expo-router';

export const unstable_settings = {
   anchor: '(auth)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Inter: require('../assets/fonts/InterRegular.ttf'),
  });

   useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#F3F3F7'}}>
      <StatusBar barStyle='dark-content' />
      <AuthProvider>
   <Stack
       screenOptions={{
        headerShown: false
       }}
     >
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
         <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          </Stack>

      </AuthProvider>
  
          </SafeAreaView>
  );
}
