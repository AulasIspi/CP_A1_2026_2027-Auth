import { palete } from "@/constants/colors";
import { useAuth } from "@/context/userContext";
import { loginStyles } from "@/styles/loginStyles";
import { AntDesign } from '@react-native-vector-icons/ant-design';
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import { MaterialIcons } from '@react-native-vector-icons/material-icons';
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
const bullhorn = require('../../assets/images/bullhorn.png');

export default function Login(){

   const router = useRouter();
   const [secure, setSecure] = useState<boolean>(true);
   const [email, setEmail] = useState<string>('')
   const [password, setPassword] = useState<string>('')
   const { loading, login } = useAuth();

   const singin = async()=>{
      try {
        await login(email,password)
        router.replace("/home")
      } catch (error) {
        alert(error)
      }
   }
    
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{flex: 1, paddingTop: 50,  backgroundColor: palete.background}}>
    <View style={loginStyles.container}>
      <View style={loginStyles.iconBackground}>
        <Image source={bullhorn} />
        </View>
      <Text style={loginStyles.title}>Login</Text>
      <Text style={loginStyles.subtitle}>Desfrute do melhor que o mundo do entretenimento</Text>


      <View style={loginStyles.form}>
        <View style={loginStyles.inputContainer}>
 <TextInput onChangeText={setEmail} placeholder="Nome" style={loginStyles.input}/>
       <FontAwesome6 style={loginStyles.iconLeft} name="user" size={20} color={palete.secondary} />
          </View>

     <View style={loginStyles.inputContainer}>
 <TextInput onChangeText={setPassword} secureTextEntry={secure} placeholder="Senha" style={loginStyles.input}/>
       <FontAwesome6 style={loginStyles.iconLeft} name="closed-captioning" size={20} color={palete.secondary} />
        {
          secure ?  <FontAwesome6 onPress={()=>setSecure(!secure)} style={loginStyles.iconRight} name="eye-slash" size={20} color={palete.secondary} />
          :  <FontAwesome6 onPress={()=>setSecure(!secure)} style={loginStyles.iconRight} name="eye" size={20} color={palete.secondary} />
        }
          </View>
      
        <Text style={[loginStyles.subtitle,{ textAlign: 'right', width: '100%' }]}>Esqueceu senha?</Text>
       
      
        <TouchableOpacity onPress={singin} style={loginStyles.loginButton}>
          <Text style={loginStyles.loginButtonText}>Entrar</Text>
        </TouchableOpacity>


      </View>
    <View style={loginStyles.footer}>
      <Text style={loginStyles.loginSocialButtonText}>ou</Text>
       <TouchableOpacity style={loginStyles.socialButton}>
         <AntDesign  name="google" size={20} color={palete.google} />
          <Text style={[loginStyles.loginSocialButtonText,{ color: palete.dark }]}>Entrar com Google</Text>
        </TouchableOpacity>
         <TouchableOpacity style={loginStyles.socialButton}>
          <MaterialIcons name="facebook" size={20} color={palete.facebook} />
          <Text style={loginStyles.loginSocialButtonText}>Entrar com Facebook</Text>
        </TouchableOpacity>

        <View style={{display: 'flex', flexDirection: 'row', gap: 5, marginTop: 10}}>
            <Text style={[loginStyles.loginSocialButtonText,{ color : '#B3B3B5'}]}>Não tens uma conta?</Text>
              <Link href="/register" style={{display: 'flex', flexDirection: 'row', gap: 5, alignItems: 'center'}}>
              <Text style={[loginStyles.loginSocialButtonText,{ fontWeight: 'bold', textDecorationLine: 'underline'}]}>Criar conta</Text>
              </Link>
        </View>
    </View>
    </View>
    </ScrollView>
  );
}