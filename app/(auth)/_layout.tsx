import { useAuth } from "@/context/userContext";
import { Slot, useRouter } from "expo-router";
import { useEffect } from "react";

export default function(){

  
   const {user,loading} = useAuth();
   const router = useRouter();

   useEffect(()=>{

    if(user) router.replace('/home')
   },[loading]);

  return (
    <Slot />
  );
}