console.log("REAL DASHBOARD LOADED");

import AppLayout from "../layouts/AppLayout";
import Card from "../components/ui/Card";

import {
    Trophy,
    Brain,
    Target,
    Sparkles,
    ShieldCheck,
    ArrowUpRight,
    Rocket,
    TrendingUp,
    CheckCircle2,
    Activity,
    Zap
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useProfile } from "../hooks/useProfile";
import { useUserData } from "../hooks/useUserData";



function StatCard({
    icon: Icon,
    title,
    value,
    subtitle
}) {

return (

<Card
className="
relative
overflow-hidden
group
hover:-translate-y-1
transition-all
duration-300
bg-white/[0.04]
border-white/10
"
>

<div
className="
absolute
inset-0
bg-gradient-to-br
from-violet-500/20
to-transparent
opacity-0
group-hover:opacity-100
transition
"
/>


<div
className="
relative
flex
justify-between
items-center
"
>

<div>

<p className="text-sm text-slate-400">
{title}
</p>


<h2 className="
text-3xl
font-bold
mt-2
">

{value}

</h2>


<p className="
text-xs
text-violet-300
mt-2
">

{subtitle}

</p>

</div>



<div
className="
p-3
rounded-2xl
bg-violet-500/20
border
border-violet-400/20
"
>

<Icon
size={25}
className="text-violet-300"
/>

</div>


</div>

</Card>

)

}





export default function Dashboard(){


const navigate = useNavigate();



const {
profile = {}
} = useProfile() || {};



const {
userData = {},
analysis = null,
loading = false
} = useUserData() || {};



if(loading){

return (

<AppLayout>

<div className="p-10 text-white">

Loading AI career data...

</div>

</AppLayout>

)

}



const career =
analysis?.careers?.length
?
analysis.careers[0]
:
null;



const careerScore =
career?.score || 78;



const username =
profile?.fullName ||
userData?.fullName ||
"Explorer";




return (

<AppLayout>

<div className="space-y-6 animate-in fade-in duration-700">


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
flex
items-center
gap-2
text-violet-300
text-sm
font-semibold
"
>

<Sparkles size={18}/>

AI CAREER COMMAND CENTER

</div>



<h1
className="
text-4xl
font-black
mt-4
"
>

Welcome back,

<span className="
ml-2
gradient-text
">

{username}

</span>


</h1>


<p
className="
mt-3
text-slate-300
"
>

Your AI career copilot is analyzing your skills,
opportunities and next moves.

</p>



<button

onClick={()=>navigate("/career-discovery")}

className="
mt-6
px-5
py-3
rounded-xl
bg-white
text-black
font-semibold
flex
gap-2
items-center
hover:scale-105
transition
"

>

Explore career path

<ArrowUpRight size={18}/>

</button>


</div>



<Card>

<div className="flex items-center gap-3">

<ShieldCheck className="text-emerald-400"/>

<div>

<p className="text-sm text-slate-400">
Status
</p>

<h3 className="font-bold">
AI Powered Growth
</h3>

</div>

</div>


<div className="mt-8 flex items-center gap-3">

<Activity className="text-violet-400"/>

Career intelligence active

</div>


</Card>


</div>






<div
className="
grid
grid-cols-2
xl:grid-cols-4
gap-5
"
>


<StatCard

icon={Trophy}

title="Career Score"

value={`${careerScore}%`}

subtitle="Compatibility"

/>



<StatCard

icon={Brain}

title="AI Level"

value={analysis?.level || "Beginner"}

subtitle="Skill intelligence"

/>



<StatCard

icon={Target}

title="Skill Progress"

value="42%"

subtitle="Learning growth"

/>



<StatCard

icon={Zap}

title="AI Confidence"

value="91%"

subtitle="Recommendation"

/>


</div>






<Card>


<div className="flex items-center gap-3">

<Rocket className="text-violet-300"/>

<h2 className="text-3xl font-bold">

{career?.title || "Cybersecurity Specialist"}

</h2>


</div>


<p className="mt-5 text-slate-400">

{
career?.why ||
"Your skills create a strong foundation."
}

</p>



<div className="mt-6">


<div className="flex justify-between">

<span>
Career compatibility
</span>


<b className="text-violet-300">

{careerScore}%

</b>


</div>



<div className="h-3 mt-2 bg-white/10 rounded-full overflow-hidden">

<div

className="
h-full
bg-gradient-to-r
from-violet-500
to-indigo-500
"

style={{
width:`${careerScore}%`
}}

/>


</div>


</div>



</Card>




<Card>


<div className="flex gap-3 items-center">

<TrendingUp className="text-emerald-400"/>

<h2 className="font-bold text-xl">

AI Recommendation

</h2>


</div>



<p className="mt-6 text-slate-300">

{
analysis?.advice ||
"Build your next skill and create a project."
}


</p>


<div className="mt-5 flex gap-2 text-emerald-300">

<CheckCircle2/>

Career momentum increasing

</div>



</Card>



</div>


</AppLayout>

)

}