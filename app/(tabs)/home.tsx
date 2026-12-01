import Ionicons from '@react-native-vector-icons/ionicons';
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function Home(){


    return (
        <ScrollView
         className="flex-1 bg-[#F3F3F7] p-4"
        >
  <View className="flex-row justify-between items-center p-4">
    <View className="gap-y-2">
        <Text className="text-4xl font-[Inter] font-bold">yume <View className="bg-[#E52851] h-2 w-2 rounded-full"></View> </Text>
        <Text className="text-md text-[#696971] font-[Inter] font-normal">Seu próximo universo.</Text>
    </View>

    <TouchableOpacity className="bg-[#fff] p-2 w-14 h-14 rounded-full relative shadow-md justify-center items-center">
        <Ionicons name="notifications-outline" size={26} color="black" />
        <View className="bg-[#E52851] h-2 w-2 absolute top-3 right-4 rounded-full"></View>
    </TouchableOpacity>
    </View>




            </ScrollView>
    );
}