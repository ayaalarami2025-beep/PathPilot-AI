import { useState } from "react";

import AppLayout from "../layouts/AppLayout";

import Card from "../components/ui/Card";

import ProgressBar from "../components/ui/ProgressBar";

import Button from "../components/ui/Button";

import { Link } from "react-router-dom";

import {
    Sparkles,
    CheckCircle,
    Loader2,
    Target
} from "lucide-react";


import {
    getAnalysis,
    generateRoadmap
} from "../services/aiService";


import { useProfile } from "../hooks/useProfile";





export default function LearningRoadmap() {


    const { profile } = useProfile();


    const analysis =
        getAnalysis();



    const career =
        analysis &&
        analysis.careers &&
        analysis.careers.length > 0

        ?

        analysis.careers[0]

        :

        null;





    const [roadmap,setRoadmap] = useState(

        () => {

            const saved =
                localStorage.getItem(
                    "pathpilot-ai-roadmap"
                );


            return saved
                ?
                JSON.parse(saved)
                :
                [];

        }

    );





    const [completed,setCompleted] = useState(

        () => {

            const saved =
                localStorage.getItem(
                    "pathpilot-roadmap-progress"
                );


            return saved
            ?
            JSON.parse(saved)
            :
            [];

        }

    );





    const [loading,setLoading] =
        useState(false);







async function createRoadmap(){

    try {

        setLoading(true);


        console.log(
            "Generating roadmap for:",
            career.title
        );


        const result =
            await generateRoadmap(
                profile,
                career.id
            );


        console.log(
            "AI Roadmap:",
            result
        );



        if(
            result &&
            result.length > 0
        ){

            setRoadmap(result);


            localStorage.setItem(
                "pathpilot-ai-roadmap",
                JSON.stringify(result)
            );


        }


    }

    catch(error){


        console.error(
            "Roadmap generation failed:",
            error
        );


        alert(
            "AI generation failed. Check console."
        );


    }

    finally{


        setLoading(false);


    }

}

    









    function toggle(index){


        let next;


        if(
            completed.includes(index)
        ){


            next =
            completed.filter(
                item=>item!==index
            );


        }

        else{


            next =
            [
                ...completed,
                index
            ];


        }




        setCompleted(next);



        localStorage.setItem(

            "pathpilot-roadmap-progress",

            JSON.stringify(next)

        );


    }








    if(!career){


        return (

            <AppLayout>

                <Link to="/onboarding">

                    <Button>

                        Complete profile →

                    </Button>

                </Link>


            </AppLayout>

        );


    }









    return (


<AppLayout>


<div className="space-y-8">





<div>


<p className="
text-xs
uppercase
tracking-[.2em]
text-indigo-400
font-bold
">

AI GENERATED ROADMAP

</p>



<h1 className="
text-4xl
font-black
mt-3
text-white
">

Roadmap to {career.title}

</h1>



<p className="
text-slate-400
mt-3
">

A personalized AI learning journey based on your skills and goals.

</p>


</div>









<Card>


<div className="
flex
justify-between
items-center
">


<div>


<h2 className="
font-bold
text-xl
">

Career Progress

</h2>



<p className="
text-slate-400
text-sm
mt-2
">

{
completed.length
}

of

{
roadmap.length || 4
}

milestones complete

</p>


</div>




<div className="
text-3xl
font-black
text-indigo-400
">


{
roadmap.length

?

Math.round(
completed.length /
roadmap.length *
100
)

:

0

}%

</div>


</div>





<ProgressBar

className="mt-5"

value={

roadmap.length

?

completed.length /
roadmap.length *
100

:

0

}

/>


</Card>









{
roadmap.length===0 && (


<Card>


<div className="
text-center
space-y-5
">


<Sparkles
className="
mx-auto
text-indigo-400
"
size={40}
/>



<h2 className="
text-xl
font-bold
">

Create your AI roadmap

</h2>



<p className="
text-slate-400
">

PathPilot will analyze your career target and generate a personalized learning plan.

</p>




<Button

onClick={createRoadmap}

disabled={loading}

>


{

loading

?

<>

<Loader2
className="animate-spin"
/>

Generating...

</>

:

<>

<Sparkles size={18}/>

Generate AI Roadmap

</>

}



</Button>


</div>


</Card>


)

}









<div className="
space-y-5
">


{

roadmap.map(
(item,index)=>(


<Card

key={index}

className="
flex
gap-5
"

>


<button

onClick={()=>toggle(index)}

className="
mt-1
"


>

{

completed.includes(index)

?

<CheckCircle
className="text-emerald-400"
/>

:

<Target
className="text-indigo-400"
/>

}


</button>





<div>


<p className="
text-sm
font-bold
text-indigo-400
">

Month {item.month}

</p>




<h2 className="
text-xl
font-bold
mt-2
">

{item.phase}

</h2>



<p className="
text-slate-300
mt-3
">

<b>
Skills:
</b>

{" "}

{item.skills}

</p>




<p className="
text-slate-400
mt-2
">

<b>
Project:
</b>

{" "}

{item.project}

</p>



</div>




</Card>


)

)


}




</div>







</div>


</AppLayout>


    );


}