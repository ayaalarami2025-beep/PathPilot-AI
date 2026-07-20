import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "../firebase/firebase";
import { useAuth } from "../context/AuthContext";


export function useUserData(){

    const { user } = useAuth();

    const [userData,setUserData] = useState(null);


    useEffect(()=>{

        if(!user) return;


        const userRef = ref(
            database,
            `users/${user.uid}`
        );


        const unsubscribe = onValue(
            userRef,
            (snapshot)=>{

                if(snapshot.exists()){

                    setUserData(snapshot.val());

                }

            }
        );


        return ()=>unsubscribe();


    },[user]);


    return {
        userData
    };

}