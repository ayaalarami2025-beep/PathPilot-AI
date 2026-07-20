import { useState } from "react";

import {
  signInWithEmailAndPassword
} from "firebase/auth";

import {
  auth
} from "../firebase/firebase";

import {
  useNavigate
} from "react-router-dom";



export default function Login(){


const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const [loading,setLoading]=useState(false);


const navigate = useNavigate();





async function login(){


try{


setLoading(true);



const result = await signInWithEmailAndPassword(

    auth,

    email,

    password

);



const user = result.user;



// حفظ المستخدم الحالي

localStorage.setItem(
  "pathpilot-user-id",
  user.uid
);



localStorage.setItem(
  "pathpilot-user",
  JSON.stringify({
    uid:user.uid,
    email:user.email
  })
);



// الذهاب لبناء المسار

navigate("/onboarding");



}

catch(error){


console.log(error);



if(error.code === "auth/invalid-credential"){

alert(
"Email or password is incorrect"
);

}

else if(error.code === "auth/user-not-found"){

alert(
"Account does not exist"
);

}

else{

alert(error.message);

}



}

finally{


setLoading(false);


}


}







return (

<div className="login-page">


<div className="login-card">


<h1>
Welcome Back 🚀
</h1>



<input

type="email"

placeholder="Email"

value={email}

onChange={
e=>setEmail(e.target.value)
}

/>



<input

type="password"

placeholder="Password"

value={password}

onChange={
e=>setPassword(e.target.value)
}

/>



<button

onClick={login}

disabled={loading}

>


{

loading

?

"Logging in..."

:

"Login"

}



</button>



</div>


</div>


);


}