import { palete } from "@/constants/colors";
import { useAuth } from "@/context/userContext";
import { WatchlistProvider } from "@/context/WatchlistContext";
import Feather from "@react-native-vector-icons/feather";
import { Tabs, useRouter } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";

export default function TabsLayout() {

   const {user,loading} = useAuth();
   const router = useRouter();

   useEffect(()=>{
    if(!user) router.replace('/')
   },[loading]);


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
            tabBarIcon: ({ focused, color }) => (
              <View className={`h-8 w-8 items-center justify-center rounded-full ${focused ? 'bg-[#FDDCD5]' : ''}`}>
                <Feather name="home" size={17} color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            tabBarLabel: 'Explorar',
            tabBarIcon: ({ focused, color }) => (
              <View className={`h-8 w-8 items-center justify-center rounded-full ${focused ? 'bg-[#FDDCD5]' : ''}`}>
                <Feather name="search" size={17} color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="mylist"
          options={{
            tabBarLabel: 'Minha lista',
            tabBarIcon: ({ focused, color }) => (
              <View className={`h-8 w-8 items-center justify-center rounded-full ${focused ? 'bg-[#FDDCD5]' : ''}`}>
                <Feather name="bookmark" size={17} color={color} />
              </View>
            ),
          }}
        />
      </Tabs>
    </WatchlistProvider>
  );
}