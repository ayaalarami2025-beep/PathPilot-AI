import {
    ref,
    set,
    update,
    get
} from "firebase/database";

import {
    database
} from "../firebase/firebase";





export async function saveUserProfile(
    uid,
    profile
) {

    await set(
        ref(
            database,
            `users/${uid}/profile`
        ),
        profile
    );

}







export async function saveUserData(
    uid,
    data
) {


    await update(

        ref(
            database,
            "users/" + uid
        ),

        data

    );


}







export async function getUserData(
    uid
) {


    const snapshot =
        await get(

            ref(
                database,
                "users/" + uid
            )

        );



    if (snapshot.exists()) {

        return snapshot.val();

    }



    return null;


}