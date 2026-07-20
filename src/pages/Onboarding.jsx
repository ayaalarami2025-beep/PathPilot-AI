import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { useProfile } from "../hooks/useProfile";
import { analyzeProfile } from "../services/aiService";
import { useAuth } from "../context/AuthContext";

import { saveUserProfile } from "../services/userService";

import {
User,
GraduationCap,
Code2,
Briefcase,
Heart,
Target,
ArrowRight,
Sparkles,
Loader2
} from "lucide-react";

import GlassCard from "../components/ui/GlassCard";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import StepIndicator from "../components/ui/StepIndicator";

import { useNavigate } from "react-router-dom";


const steps=[
"Personal",
"Education",
"Skills",
"Experience",
"Interests",
"Goals"
];



export default function Onboarding(){


const navigate=useNavigate();

const {user}=useAuth();

const {saveProfile}=useProfile();


const [step,setStep]=useState(0);

const [loading,setLoading]=useState(false);



const [profile,setProfile]=useState({

fullName:"",
educationLevel:"",
fieldOfStudy:"",
skills:"",
programmingLanguages:"",
technicalSkills:"",
softSkills:"",
yearsExperience:"",
interests:"",
goals:"",
industries:""

});




function update(field,value){

setProfile(prev=>({

...prev,

[field]:value

}));

}




function validateStep(){


const required=[

["fullName","Full name"],

["educationLevel","Education level"],

["fieldOfStudy","Field of study"],

["skills","Skills"],

["goals","Career goals"]

];


const currentFields={


0:["fullName"],

1:["educationLevel","fieldOfStudy"],

2:["skills","programmingLanguages"],

3:["softSkills"],

4:["interests","industries"],

5:["goals"]

};



for(const field of currentFields[step]){

if(!profile[field]){

alert(
`Please complete ${field.replace("_"," ")}`
);

return false;

}

}


return true;


}







async function next(){


if(!validateStep()) return;



if(step < steps.length-1){

setStep(prev=>prev+1);

return;

}



if(!user){

alert("Please login first");

navigate("/");

return;

}



try{


setLoading(true);



const finalProfile={

...profile,

uid:user.uid,

createdAt:new Date().toISOString()

};



await saveUserProfile(

user.uid,

finalProfile

);



if(saveProfile){

saveProfile(finalProfile);

}



const aiResult=await analyzeProfile(finalProfile);



const completedProfile={

...finalProfile,

aiAnalysis:aiResult || null

};



if(saveProfile){

saveProfile(completedProfile);

}



await saveUserProfile(

user.uid,

completedProfile

);



navigate("/dashboard");



}

catch(error){

console.error(error);

alert(
error.message ||
"Something went wrong"
);

}

finally{

setLoading(false);

}


}





function back(){

if(step>0){

setStep(prev=>prev-1);

}

}



const icons=[

User,
GraduationCap,
Code2,
Briefcase,
Heart,
Target

];


const Icon=icons[step];





return (

<div className="
min-h-screen
bg-slate-950
flex
items-center
justify-center
px-5
py-10
">


<div className="
absolute
w-96
h-96
bg-violet-600/20
blur-3xl
rounded-full
"/>



<GlassCard

className="
relative
z-10
w-full
max-w-3xl
p-8
"

>


<div className="text-center mb-10">


<div className="
inline-flex
p-4
rounded-2xl
bg-violet-500/20
text-violet-300
">

<Icon size={32}/>

</div>



<div className="
flex
justify-center
gap-2
mt-5
text-violet-300
">

<Sparkles size={18}/>

PathPilot AI

</div>



<h1 className="
text-4xl
font-bold
text-white
mt-4
">

Build your AI career path

</h1>



<p className="
text-slate-400
mt-3
">

Tell us about yourself and AI will create your roadmap.

</p>


</div>




<StepIndicator

steps={steps}

current={step}

/>






<div className="mt-8">


{step===0 &&

<Input
label="Full name"
placeholder="John Doe"
value={profile.fullName}
onChange={e=>update("fullName",e.target.value)}
/>

}



{step===1 &&

<>

<Select

label="Education level"

value={profile.educationLevel}

onChange={e=>update(
"educationLevel",
e.target.value
)}

options={[

"Bachelor's degree",
"Master degree",
"Self learning",
"Other"

]}

/>



<Input

label="Field of study"

placeholder="Computer Science"

value={profile.fieldOfStudy}

onChange={e=>update(
"fieldOfStudy",
e.target.value
)}

/>

</>

}




{step===2 &&

<>

<Input
label="Skills"
placeholder="Python, Linux, Networking"
value={profile.skills}
onChange={e=>update("skills",e.target.value)}
/>


<Input
label="Programming languages"
placeholder="Python, JavaScript"
value={profile.programmingLanguages}
onChange={e=>update("programmingLanguages",e.target.value)}
/>


<Input
label="Technical skills"
placeholder="Git, SQL, Cloud"
value={profile.technicalSkills}
onChange={e=>update("technicalSkills",e.target.value)}
/>


</>

}



{step===3 &&

<>

<Input
label="Soft skills"
placeholder="Communication, Leadership"
value={profile.softSkills}
onChange={e=>update("softSkills",e.target.value)}
/>


<Input
label="Years experience"
placeholder="2"
value={profile.yearsExperience}
onChange={e=>update("yearsExperience",e.target.value)}
/>


</>

}




{step===4 &&

<>

<Input
label="Interests"
placeholder="AI, Cybersecurity"
value={profile.interests}
onChange={e=>update("interests",e.target.value)}
/>


<Input
label="Preferred industries"
placeholder="Fintech, Health"
value={profile.industries}
onChange={e=>update("industries",e.target.value)}
/>


</>

}



{step===5 &&

<Input

label="Career goals"

placeholder="Become AI Engineer"

value={profile.goals}

onChange={e=>update("goals",e.target.value)}

/>

}



</div>





<div className="
flex
justify-between
mt-10
">


<button

onClick={back}

disabled={step===0}

className="
px-6
py-3
rounded-xl
bg-white/10
text-white
disabled:opacity-30
"

>

Back

</button>




<button

onClick={next}

disabled={loading}

className="
px-7
py-3
rounded-xl
bg-gradient-to-r
from-violet-600
to-indigo-600
text-white
font-semibold
flex
items-center
gap-2
disabled:opacity-50
"

>


{
loading

?

<>

<Loader2 className="animate-spin"/>

Creating...

</>

:

step===steps.length-1

?

"Create my career path"

:

"Continue"

}



<ArrowRight size={18}/>


</button>


</div>




</GlassCard>


</div>

)

}