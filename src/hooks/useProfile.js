import {
    useState,
    useEffect
}
from "react";


import {
    useAuth
}
from "../context/AuthContext";


import {
    saveUserData,
    getUserData
}
from "../services/userService";



export function useProfile() {


    const { user } = useAuth();


    const [profile, setProfile] = useState(null);



    useEffect(() => {


        async function load() {


            if (user) {


                const data =
                    await getUserData(
                        user.uid
                    );



                setProfile(
                    data && data.profile ?
                    data.profile :
                    {});


            }


        }



        load();



    }, [user]);





    async function saveProfile(data) {


        if (!user)
            return;



        await saveUserData(

            user.uid,

            {

                profile: data

            }

        );



        setProfile(data);


        return data;


    }



    return {

        profile,

        saveProfile

    };


}