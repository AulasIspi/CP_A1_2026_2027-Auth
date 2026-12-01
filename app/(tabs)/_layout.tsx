import { palete } from "@/constants/colors";
import Feather from "@react-native-vector-icons/feather";
import { Tabs } from "expo-router";

export default function TabsLayout(){

    return (
            <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    borderTopWidth: 0,
                    elevation: 0,
                    shadowOpacity: 0,
                    alignItems: 'center',
                    justifyContent: 'center'
                },
               tabBarActiveTintColor: palete.pink,
               tabBarInactiveTintColor: palete.secondary,
               tabBarActiveBackgroundColor: palete.backgroundPink,
            } 
            }
            >
                <Tabs.Screen 
                name="home"
                options={{
                    tabBarLabel: "Início",
                    title:'',
                    tabBarIcon:  ({size,color})=><Feather name="home" size={size} color={color} />
                }}
                 />

                       <Tabs.Screen 
                name="search"
                options={{
                    tabBarLabel: "Explorar",
                    title:'',
                    tabBarIcon:  ({size,color})=><Feather name="search" size={size} color={color} />
                }}
                 />

                  <Tabs.Screen 
                name="mylist"
                options={{
                    tabBarLabel: "Minha Lista",
                    title:'',
                    tabBarIcon:  ({size,color})=><Feather name="bookmark" size={size} color={color} />
                }}
                 />
            </Tabs>
    );
}