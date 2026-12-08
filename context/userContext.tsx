import { create, read, remove } from "@/db/crud";
import User from "@/model/user";
import { useRouter } from "expo-router";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";


type AuthContextType = {
    user : User | null;
    login: (email: string, password: string)=>Promise<void | null>;
    register: (email: string, name: string, password: string)=>Promise<void | null>;
    siginOut: ()=>Promise<void>
    loading: boolean
}


const AuthContext = createContext<AuthContextType | null>(null)

function AuthProvider({ children }:{ children : ReactNode}){

    const [user, setUser] = useState<User | null>(null)
    const [loading, isLoading ] = useState<boolean>(false)
    const router = useRouter();
    
    useEffect(()=>{
        ( async()=>{
                isLoading(true)
            try {
                const data = await read();
                if(data != null){
                    const dt = JSON.parse(data as any)
                    setUser(dt)
                }
                if(!data){
                    router.replace("/")
                }
            } finally {
                 isLoading(false)
            }

        })();

    },[])

    const singin = async (email: string, password: string)=>{

        if(!email || !password) throw new Error("Credentials Empty");

        const savedDate = await read();
        if(!savedDate) throw new Error("User Not found!")
          const dt = JSON.parse(savedDate as any)
            if(dt.email != email || dt.password != password) throw new Error("Credentials invalid");
        setUser(dt)
    }

        const singup = async (email: string, name: string, password: string)=>{

        if(!email || !password || !name) throw new Error("Data Empty");

         await create({
            id : Date.now.toString(),
            email,
            name,
            password
        });
    }

    const siginOut = async()=>{
        await remove();
        setUser(null)
        router.replace('/')
    }

    return (
        <AuthContext.Provider value={{siginOut, user, login : singin,register : singup, loading}}>
            {children}
        </AuthContext.Provider>
    )
}

 function useAuth(){
    const ctx = useContext(AuthContext)
    if(!ctx) throw new Error("useAuth must be used within a AuthProvider");
    
    return ctx;
}

export { AuthProvider, useAuth };

