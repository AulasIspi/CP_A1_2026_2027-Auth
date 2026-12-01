import AntDesign from "@react-native-vector-icons/ant-design";
import { Tabs } from "expo-router";

export default function TabsLayout(){

    return (
            <Tabs
            screenOptions={{
                headerShown: false,
            }}
            >
                <Tabs.Screen 
                name="home"
                options={{
                    tabBarLabel: "Início",
                    title:'',
                    tabBarIcon:  ({size,color})=><AntDesign name="home" size={size} color={color} />
                }}
                 />
            </Tabs>
    );
}