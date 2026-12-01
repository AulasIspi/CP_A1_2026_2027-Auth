import { palete } from "@/constants/colors";
import AntDesign from "@react-native-vector-icons/ant-design";
import { Drawer } from "expo-router/drawer";

export default function DrawerLayout(){

    return (
            <Drawer
            screenOptions={{
                drawerActiveBackgroundColor: palete.backgroundPink
            }}
            >
                <Drawer.Screen 
                name="home"
                options={{
                    drawerLabel: "Início",
                    title:'',
                    drawerIcon:  ({size,color})=><AntDesign name="home" size={size} color={color} />
                }}
                 />
            </Drawer>
    );
}