import { palete } from "@/constants/colors";
import { StyleSheet } from "react-native";


export const loginStyles = StyleSheet.create({
    container : {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
       
    },
    iconBackground: {
        height: 100,
        width: 100,
        borderRadius: 50,
        backgroundColor: palete.backgroundPink,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title:{
        fontFamily: 'Inter',
        fontSize: 40,
        color: palete.dark,
        fontWeight: 'medium',
        marginVertical: 14
    },
    subtitle:{
        fontFamily: 'Inter',
        fontSize: 16,
        color: palete.secondary,
        fontWeight: 'regular',
        textAlign:'center'
    },
    form :{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        padding: 12,
        marginTop: 20
    },
    input : {
        width: '100%',
        height: 40,
        borderRadius: 50,
        paddingLeft:40,
        backgroundColor: palete.primary
    },
    iconLeft: {
        position: 'absolute',
        left: 10,
        top: 10,
    },
    iconRight: {
        position: 'absolute',
        right: 10,
        top: 10,
    },
    inputContainer: {
        position: 'relative',
        width: '100%',
    },
    loginButton: {
        width: '80%',
        height: 40,
        borderRadius: 50,
        backgroundColor: palete.pink,
        boxShadow: '0px 4px 4px #00000040',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20
    },
    loginButtonText: {
        fontFamily: 'Inter',
        fontSize: 16,
        color: palete.primary,
        fontWeight: 'medium',
    },
    footer :{
        width: '100%',
         display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12
    },
    socialButton:{
        width: '80%',
        height: 40,
        borderRadius: 50,
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: palete.dark,
        display: 'flex',
        flexDirection: 'row',
        gap: 10,
        justifyContent: 'center',
        alignItems: 'center',
        
    },
     loginSocialButtonText: {
        fontFamily: 'Inter',
        fontSize: 14,
        color: palete.dark,
        fontWeight: 'regular',
    },
});