import { palete } from "@/constants/colors";
import { WatchlistProvider } from "@/context/WatchlistContext";
import Feather from "@react-native-vector-icons/feather";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <WatchlistProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#ECEBF0',
            borderTopWidth: 1,
            elevation: 0,
            height: 62,
            paddingBottom: 7,
            paddingTop: 6,
            shadowOpacity: 0,
          },
          tabBarActiveTintColor: palete.pink,
          tabBarInactiveTintColor: palete.secondary,
          tabBarLabelStyle: { fontFamily: 'Inter', fontSize: 10, marginTop: 2 },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            tabBarLabel: 'Início',
            tabBarIcon: ({ size, color }) => <Feather name="home" size={size} color={color} />,
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            tabBarLabel: 'Explorar',
            tabBarIcon: ({ size, color }) => <Feather name="search" size={size} color={color} />,
          }}
        />
        <Tabs.Screen
          name="mylist"
          options={{
            tabBarLabel: 'Minha lista',
            tabBarIcon: ({ size, color }) => <Feather name="bookmark" size={size} color={color} />,
          }}
        />
      </Tabs>
    </WatchlistProvider>
  );
}