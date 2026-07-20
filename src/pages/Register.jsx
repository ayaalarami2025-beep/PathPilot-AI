import { useState } from "react";

import {
  createUserWithEmailAndPassword
} from "firebase/auth";

import {
  auth
} from "../firebase/firebase";

import {
  saveUserData
} from "../services/userService";

import {
  useNavigate
} from "react-router-dom";


export default function Register(){


const [email,setEmail] = useState("");

const [password,setPassword] = useState("");

const [loading,setLoading] = useState(false);


const navigate = useNavigate();





async function register(){


try{


setLoading(true);



const result = await createUserWithEmailAndPassword(

  auth,

  email,

  password

);



const user = result.user;



// حفظ بيانات المستخدم

await saveUserData(

user.uid,

{

email:user.email,

profile:{},

analysis:{},

roadmap:[],

progress:[],

createdAt:new Date().toISOString()

}

);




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





alert("Account created 🚀");



// الانتقال لبناء المسار

navigate("/onboarding");



}


catch(error){


console.log(error);


if(error.code === "auth/email-already-in-use"){

alert(
"Email already exists"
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
Create Account 🚀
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

onClick={register}

disabled={loading}

>


{

loading

?

"Creating account..."

:

"Register"

}


</button>



</div>


</div>


);


}