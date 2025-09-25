// app/_layout.tsx
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) return null;

  return (
    <ThemeProvider value={colorScheme === 'white' ? DarkTheme : DefaultTheme}>
     <Stack screenOptions={{ headerShown: false , }}>
  <Stack.Screen name="index" />
  <Stack.Screen name="splash" />
  <Stack.Screen name="auth/login" />
  <Stack.Screen name="auth/signup" />
  <Stack.Screen name="(tabs)" />
  <Stack.Screen name="(screens)/BodyCalculatorScreen" />
  <Stack.Screen name="(screens)/VirtualTryOnScreen" />
  <Stack.Screen name="(screens)/WardrobeMatrixScreen" />
  <Stack.Screen name="+not-found" />
</Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
