import { palete } from "@/constants/colors";
import AntDesign from "@react-native-vector-icons/ant-design";
import { Tabs } from "expo-router";

export default function(){

  return (
     <Tabs
     screenOptions={{
      headerShown: false,
      tabBarStyle : {
        marginHorizontal: 12,
        position: 'absolute',
        bottom: 20,
        borderRadius: 20,
        borderTopWidth: 0
      },
      tabBarInactiveTintColor: palete.background,
      tabBarActiveTintColor: palete.pink
     }}
     >

    <Tabs.Screen 
     name="index"
     options={{
      tabBarLabel : 'Login',
      tabBarIcon : ({size,color})=><AntDesign name="user" size={size} color={color} />
     }}
     
     />
   <Tabs.Screen  
   name="register"
   options={{
    //  href: null,
      tabBarLabel : 'Register',
      tabBarIcon : ({size, color})=><AntDesign name="user-add" size={size} color={color} />
     }}
   />
     </Tabs>
  );
}