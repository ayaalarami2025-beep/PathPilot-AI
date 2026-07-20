import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Sparkles,
  Brain,
  Target,
  Map,
  ShieldCheck
} from "lucide-react";

import Button from "../components/ui/Button";



const features = [
  {
    icon: Brain,
    title:"AI Career Intelligence",
    text:"Analyze your skills, interests, and goals to discover the best career direction."
  },
  {
    icon: Target,
    title:"Skill Gap Analysis",
    text:"Understand what skills you need and what to learn next."
  },
  {
    icon: Map,
    title:"Personal Roadmap",
    text:"Follow an AI-generated learning journey toward your target career."
  },
  {
    icon: ShieldCheck,
    title:"Career Simulation",
    text:"Experience your future career path before committing."
  }
];



export default function Home(){


return (

<div className="
min-h-screen
bg-slate-950
text-white
overflow-hidden
">



{/* Background */}

<div className="
absolute
inset-0
bg-gradient-to-br
from-violet-600/20
via-transparent
to-indigo-600/20
"/>



{/* NAVBAR */}


<header className="
relative
max-w-7xl
mx-auto
px-6
py-8
flex
items-center
justify-between
">


<h1 className="
text-2xl
font-bold
">

✦ PathPilot

<span className="
text-violet-400
">

AI

</span>

</h1>




<Link to="/dashboard">

<Button>

Open Dashboard

</Button>

</Link>


</header>






{/* HERO */}



<section className="
relative
max-w-7xl
mx-auto
px-6
pt-16
pb-24

grid
lg:grid-cols-2
gap-14
items-center

">



<motion.div

initial={{
opacity:0,
x:-40
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:.7
}}

>



<div className="
inline-flex
items-center
gap-2
px-4
py-2
rounded-full
bg-violet-500/10
border
border-violet-400/20
text-violet-300
text-sm
">

<Sparkles size={16}/>

Your AI Career Copilot

</div>




<h1 className="
mt-8
text-5xl
md:text-7xl
font-bold
leading-tight
">


Find a career path

that

<span className="
text-transparent
bg-clip-text
bg-gradient-to-r
from-violet-400
to-indigo-400
">

 fits you.

</span>


</h1>




<p className="
mt-6
text-lg
text-slate-400
max-w-xl
leading-8
">

Transform your skills, strengths, and ambitions into a clear AI-powered career roadmap.

</p>






<div className="
mt-10
flex
gap-4
flex-wrap
">


<Link to="/register">

<Button
className="
px-8
py-4
flex
gap-2
"
>

Build my path

<ArrowRight size={18}/>

</Button>

</Link>



<Link to="/assistant">

<button

className="
px-8
py-4
rounded-xl
border
border-white/10
bg-white/5
hover:bg-white/10
transition
"

>

Ask AI Assistant

</button>


</Link>


</div>



</motion.div>








{/* Dashboard Preview */}



<motion.div

initial={{
opacity:0,
scale:.9
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:.7
}}

>


<div className="
rounded-3xl
bg-white/5
backdrop-blur-xl
border
border-white/10
p-6
shadow-2xl
">


<div className="
flex
justify-between
items-center
">

<p className="text-slate-400">

Career Dashboard

</p>


<span className="
text-xs
px-3
py-1
rounded-full
bg-green-500/20
text-green-300
">

AI Ready

</span>


</div>





<div className="
mt-8
space-y-5
">


<div className="
rounded-2xl
bg-white/5
p-5
">


<p className="text-sm text-slate-400">

Career Match

</p>


<h2 className="
text-4xl
font-bold
mt-2
">

82%

</h2>


</div>




<div className="
grid
grid-cols-2
gap-4
">


<div className="
bg-white/5
rounded-2xl
p-5
">

<p className="text-xs text-slate-400">

Recommended

</p>


<p className="
font-bold
mt-2
">

AI Engineer

</p>


</div>



<div className="
bg-white/5
rounded-2xl
p-5
">


<p className="text-xs text-slate-400">

Skills

</p>


<p className="
font-bold
mt-2
">

86%

</p>


</div>


</div>



</div>


</div>


</motion.div>


</section>








{/* FEATURES */}



<section className="
relative
max-w-7xl
mx-auto
px-6
pb-24
">


<h2 className="
text-4xl
font-bold
text-center
">

Everything you need to build your future

</h2>


<div className="
mt-12
grid
md:grid-cols-2
lg:grid-cols-4
gap-6
">


{features.map((item)=>{


const Icon=item.icon;


return (

<motion.div

whileHover={{
y:-8
}}

key={item.title}

className="
rounded-3xl
bg-white/5
border
border-white/10
p-6
"

>


<div className="
p-3
rounded-xl
bg-violet-500/20
inline-block
">


<Icon
className="text-violet-300"
/>


</div>



<h3 className="
mt-5
font-bold
text-xl
">

{item.title}

</h3>



<p className="
mt-3
text-sm
text-slate-400
leading-6
">

{item.text}

</p>



</motion.div>


)


})}


</div>


</section>







<footer className="
border-t
border-white/10
py-8
text-center
text-slate-500
">

© 2026 PathPilot AI — Your intelligent career companion.

</footer>



</div>


)

}