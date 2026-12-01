import { palete } from "@/constants/colors";
import { loginStyles } from "@/styles/loginStyles";
import { AntDesign } from '@react-native-vector-icons/ant-design';
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import { MaterialIcons } from '@react-native-vector-icons/material-icons';
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
const bullhorn = require('../../assets/images/bullhorn.png');

export default function Login(){
   const [secure, setSecure] = useState<boolean>(true);
     const router = useRouter();
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{flex: 1, paddingTop: 50,  backgroundColor: palete.background}}>
    <View style={loginStyles.container}>
      <View style={loginStyles.iconBackground}>
        <Image source={bullhorn} />
        </View>
      <Text style={loginStyles.title}>Sign In</Text>
      <Text style={loginStyles.subtitle}>Please enter the code we just sent </Text>
      <Text style={loginStyles.subtitle}>to email</Text>

      <View style={loginStyles.form}>
        <View style={loginStyles.inputContainer}>
 <TextInput placeholder="username" style={loginStyles.input}/>
       <FontAwesome6 style={loginStyles.iconLeft} name="user" size={20} color={palete.secondary} />
          </View>

     <View style={loginStyles.inputContainer}>
 <TextInput secureTextEntry={secure} placeholder="password" style={loginStyles.input}/>
       <FontAwesome6 style={loginStyles.iconLeft} name="closed-captioning" size={20} color={palete.secondary} />
        {
          secure ?  <FontAwesome6 onPress={()=>setSecure(!secure)} style={loginStyles.iconRight} name="eye-slash" size={20} color={palete.secondary} />
          :  <FontAwesome6 onPress={()=>setSecure(!secure)} style={loginStyles.iconRight} name="eye" size={20} color={palete.secondary} />
        }
          </View>
      
        <Text style={[loginStyles.subtitle,{ textAlign: 'right', width: '100%' }]}>Forget Password?</Text>
       
      
        <TouchableOpacity onPress={()=>router.replace('/home')} style={loginStyles.loginButton}>
          <Text style={loginStyles.loginButtonText}>Sign In</Text>
        </TouchableOpacity>


      </View>
    <View style={loginStyles.footer}>
      <Text style={loginStyles.loginSocialButtonText}>or</Text>
       <TouchableOpacity style={loginStyles.socialButton}>
         <AntDesign  name="google" size={20} color={palete.google} />
          <Text style={[loginStyles.loginSocialButtonText,{ color: palete.dark }]}>Sign In with Google</Text>
        </TouchableOpacity>
         <TouchableOpacity style={loginStyles.socialButton}>
          <MaterialIcons name="facebook" size={20} color={palete.facebook} />
          <Text style={loginStyles.loginSocialButtonText}>Sign In with Facebook</Text>
        </TouchableOpacity>

        <View style={{display: 'flex', flexDirection: 'row', gap: 5, marginTop: 10}}>
            <Text style={[loginStyles.loginSocialButtonText,{ color : '#B3B3B5'}]}>Don´t have  account?</Text>
              <Link href="/register" style={{display: 'flex', flexDirection: 'row', gap: 5, alignItems: 'center'}}>
              <Text style={[loginStyles.loginSocialButtonText,{ fontWeight: 'bold'}]}>Sign Up</Text>
              </Link>
        </View>
    </View>
    </View>
    </ScrollView>
  );
}