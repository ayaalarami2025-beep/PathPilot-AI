import { useEffect, useState } from "react";
import Button from "./ui/Button";


export default function Chat({
    onAsk,
    history = []
}) {


    const [messages, setMessages] = useState([

        {

            role: "assistant",

            content:
                "Hi, I’m your PathPilot assistant. Ask me about career options, skills, roadmap, or your next career move."

        }

    ]);



    const [input, setInput] = useState("");

    const [loading, setLoading] = useState(false);






    // تحديث الرسائل من الصفحة الرئيسية

    useEffect(()=>{


        if(history.length > 0){


            setMessages(history);


        }


    },[history]);









    async function send(question){


        if(
            !question.trim()
            ||
            loading
        ){

            return;

        }





        const userMessage = {


            role:"user",

            content:question


        };





        setMessages(prev=>[

            ...prev,

            userMessage

        ]);





        setInput("");

        setLoading(true);





        try{


            const answer =
                await onAsk(question);




            setMessages(prev=>[

                ...prev,

                {

                    role:"assistant",

                    content:answer

                }


            ]);



        }


        catch(error){


            setMessages(prev=>[

                ...prev,

                {

                    role:"assistant",

                    content:
                    "Sorry, I couldn't process your request."

                }


            ]);



            console.error(error);


        }




        setLoading(false);



    }









return (


<div

className="
flex
h-[560px]
flex-col
overflow-hidden
rounded-2xl
border
border-white/10
bg-slate-900/60
backdrop-blur-xl
"

>



<div

className="
border-b
border-white/10
p-5
"

>


<p className="
font-bold
text-white
">

PathPilot AI

</p>


<p className="
text-sm
text-slate-400
">

Career guidance tailored to your profile

</p>



</div>









<div

className="
flex-1
space-y-4
overflow-y-auto
p-5
"

>


{

messages.map(

(message,index)=>(


<div

key={index}

className={`

max-w-[85%]

rounded-2xl

px-4

py-3

text-sm

leading-6


${

message.role === "user"

?

"ml-auto bg-violet-600 text-white"

:

"bg-white/10 text-slate-200"

}

`}

>


{message.content}



</div>


)

)

}





{

loading &&

<div

className="
w-fit
rounded-2xl
bg-white/10
px-4
py-3
text-sm
text-slate-400
"

>

PathPilot is thinking...

</div>


}



</div>









<form

onSubmit={
e=>{

e.preventDefault();

send(input);

}

}

className="
flex
gap-3
border-t
border-white/10
p-4
"

>


<input

value={input}

onChange={
e=>setInput(e.target.value)
}


placeholder="
Ask about your career path...
"


className="
min-w-0
flex-1
rounded-xl
border
border-white/10
bg-white/5
px-4
py-3
text-sm
text-white
outline-none
placeholder:text-slate-500
focus:border-violet-500
"

/>




<Button type="submit">

Send

</Button>



</form>






</div>


)

}