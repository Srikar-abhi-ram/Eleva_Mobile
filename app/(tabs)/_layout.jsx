import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, View, StyleSheet, Animated, Easing } from 'react-native';
import { BlurView } from 'expo-blur';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: (props) => <AnimatedTabButton {...props} />, // custom animated button
        tabBarBackground: () => (
          <BlurView
            intensity={80}
            tint={colorScheme === 'dark' ? 'dark' : 'light'}
            style={StyleSheet.absoluteFill}
          />
        ),
        tabBarStyle: {
          position: 'absolute',
          left: 30,
          right: 30,
          marginHorizontal:50,
          marginVertical:50,
          borderRadius: 30,
          overflow: 'hidden',
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 4 },
          borderTopWidth: 0,
          height: 65,
          backgroundColor: 'transparent',
          paddingTop:30,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="HomeScreen"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol
              size={focused ? 30 : 26}
              name="house.fill"
              color={color}
            />
          ),
        }}
      />
   <Tabs.Screen
  name="VirtualTryOnScreen"
  options={{
    title: 'VirtualTryOn',
    tabBarIcon: ({ color, focused }) => (
      <IconSymbol
        size={focused ? 30 : 26}
        name="tshirt"  // basic t-shirt icon
        color={color}
      />
    ),
  }}
/>
      <Tabs.Screen
        name="ProfileScreen"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol
              size={focused ? 30 : 26}
              name="person.crop.circle.fill"
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}

// Custom animated tab button for scaling effect
function AnimatedTabButton({ accessibilityState, children, onPress }) {
  const focused = accessibilityState?.selected ?? false; // ✅ safe check
  const scaleValue = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    Animated.spring(scaleValue, {
      toValue: focused ? 1.15 : 1,
      friction: 5,
      tension: 150,
      useNativeDriver: true,
    }).start();
  }, [focused]);

  return (
    <Animated.View style={{ flex: 1, transform: [{ scale: scaleValue }] }}>
      <HapticTab onPress={onPress}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          {children}
        </View>
      </HapticTab>
    </Animated.View>
  );
}

