import { useState } from "react";

import AppLayout from "../layouts/AppLayout";
import Chat from "../components/Chat";

import {
    Sparkles,
    BrainCircuit,
    ShieldCheck,
    Zap,
    MessageCircle
} from "lucide-react";


import { useProfile } from "../hooks/useProfile";

import {
    askCareerAssistant,
    getAnalysis
} from "../services/aiService";




const suggestions = [

    {
        icon: BrainCircuit,
        text: "What career fits me?"
    },

    {
        icon: Zap,
        text: "What should I learn next?"
    },

    {
        icon: ShieldCheck,
        text: "How can I become a cybersecurity engineer?"
    }

];





export default function Assistant(){


    const {profile} = useProfile();


    const analysis = getAnalysis();



    const [history,setHistory] = useState([]);




    async function handleAsk(question){


        const userMessage = {


            role:"user",

            content:question

        };



        const updatedHistory = [

            ...history,

            userMessage

        ];



        setHistory(updatedHistory);




        try{


            const answer = await askCareerAssistant(

                question,

                profile,

                analysis,

                updatedHistory

            );



            const aiMessage = {


                role:"assistant",

                content:answer

            };



            setHistory(prev => [

                ...prev,

                aiMessage

            ]);



            return answer;



        }catch(error){



            console.error(error);



            return "AI assistant is temporarily unavailable.";



        }


    }







return (

<AppLayout>


<div className="space-y-8 animate-in fade-in duration-700">



<div
className="
relative
overflow-hidden
rounded-3xl
p-8
bg-gradient-to-br
from-violet-950
via-indigo-950
to-slate-950
border
border-white/10
"
>


<div
className="
absolute
right-0
top-0
w-80
h-80
bg-violet-500/30
blur-3xl
rounded-full
"
/>



<div className="relative">


<div
className="
flex
items-center
gap-3
text-violet-300
font-semibold
"
>

<Sparkles size={20}/>

AI CAREER ASSISTANT

</div>




<h1
className="
text-4xl
font-black
mt-4
"
>

Your personal AI career copilot

</h1>



<p
className="
mt-3
text-slate-300
max-w-2xl
leading-7
"
>

Ask anything about your career path,
skills, learning roadmap, and next best move.
Your answers are personalized using your profile.

</p>



<div
className="
mt-6
flex
items-center
gap-3
text-sm
text-emerald-300
"
>


<div
className="
w-2
h-2
rounded-full
bg-emerald-400
"
/>


AI system online


</div>



</div>


</div>









<div
className="
grid
xl:grid-cols-3
gap-6
"
>




<div
className="
xl:col-span-2
"
>



<div
className="
rounded-3xl
bg-white/[0.04]
border
border-white/10
p-6
"
>




<div
className="
flex
items-center
gap-3
mb-6
"
>


<div
className="
p-3
rounded-2xl
bg-violet-500/20
"
>

<MessageCircle
className="text-violet-300"
/>

</div>



<div>

<h2 className="font-bold text-xl">
PathPilot AI
</h2>


<p className="
text-sm
text-slate-400
">

Career guidance tailored to your profile

</p>


</div>


</div>






<Chat

onAsk={handleAsk}

history={history}

/>




</div>



</div>









<div className="space-y-5">





<div
className="
rounded-3xl
bg-white/[0.04]
border
border-white/10
p-6
"
>



<h3 className="font-bold text-lg">

Quick actions

</h3>



<p className="text-sm text-slate-400 mt-2">

Choose a question to start

</p>






<div className="mt-5 space-y-3">



{

suggestions.map(item=>{


const Icon=item.icon;



return (

<button

key={item.text}

onClick={()=>handleAsk(item.text)}

className="
w-full
text-left
p-4
rounded-2xl
bg-white/5
border
border-white/10
hover:bg-violet-500/10
hover:border-violet-400/30
transition
flex
items-center
gap-3
"

>


<Icon

size={18}

className="text-violet-300"

/>



<span className="text-sm text-slate-200">

{item.text}

</span>


</button>


)


})

}



</div>


</div>








<div
className="
rounded-3xl
bg-gradient-to-br
from-violet-500/20
to-indigo-500/10
border
border-violet-400/20
p-6
"
>


<h3 className="font-bold">

Career Intelligence

</h3>



<p
className="
mt-3
text-sm
text-slate-300
leading-6
"
>


{

analysis?.careers?.[0]

?

`Current strongest path:
${analysis.careers[0].title}`

:

"No career analysis yet"

}



</p>


</div>





</div>





</div>





</div>


</AppLayout>


)

}