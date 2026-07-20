import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Compass,
  Target,
  Map,
  Bot,
  Menu,
  Bell,
  Search,
  Sparkles,
  X
} from "lucide-react";

import { useProfile } from "../hooks/useProfile";



const links = [
  {
    path: "/dashboard",
    name: "Dashboard",
    icon: LayoutDashboard
  },
  {
    path: "/career-discovery",
    name: "Career Discovery",
    icon: Compass
  },
  {
    path: "/skill-gap",
    name: "Skill Gaps",
    icon: Target
  },
  {
    path: "/learning-roadmap",
    name: "Roadmap",
    icon: Map
  },
  {
    path: "/assistant",
    name: "AI Assistant",
    icon: Bot
  }
];



export default function AppLayout({children}){


const [open,setOpen]=useState(false);

const {profile}=useProfile();

const navigate = useNavigate();

const [search,setSearch]=useState("");

const [notifications,setNotifications]=useState(false);


function handleSearch(e){

    if(e.key === "Enter" && search.trim()){

        navigate(
            `/career-discovery?search=${encodeURIComponent(search)}`
        );

    }

}



return (

<div
className="
min-h-screen
flex
bg-slate-950
text-white
relative
overflow-hidden
"
>



{/* Background Glow */}

<div
className="
absolute
top-0
left-72
w-96
h-96
bg-violet-600/20
blur-[120px]
rounded-full
pointer-events-none
"
/>


<div
className="
absolute
bottom-0
right-0
w-96
h-96
bg-indigo-600/20
blur-[120px]
rounded-full
pointer-events-none
"
/>






{/* MOBILE OVERLAY */}

{
open &&

<div

onClick={()=>setOpen(false)}

className="
fixed
inset-0
bg-black/60
z-30
md:hidden
"

/>

}





{/* SIDEBAR */}



<aside

className={`
fixed
md:static
z-40

top-0
left-0

h-screen

w-72

p-6

bg-slate-900/80

backdrop-blur-2xl

border-r

border-white/10


transition-transform

duration-300


${open

?
"translate-x-0"

:

"-translate-x-full md:translate-x-0"

}

`}

>




{/* Mobile close */}

<button

onClick={()=>setOpen(false)}

className="
md:hidden
absolute
right-5
top-5
p-2
rounded-xl
bg-white/10
"

>

<X size={20}/>

</button>





{/* LOGO */}


<div className="mb-10">


<div
className="
flex
items-center
gap-3
"
>


<div
className="
w-11
h-11
rounded-2xl

bg-gradient-to-br
from-violet-500
to-indigo-600

flex
items-center
justify-center

shadow-lg
shadow-violet-500/30
"
>

<Sparkles size={23}/>


</div>




<div>


<h1
className="
text-xl
font-bold
tracking-tight
"
>

PathPilot

<span
className="
text-violet-400
"
>
 AI
</span>


</h1>


<p
className="
text-xs
text-slate-400
mt-1
"
>

Career intelligence

</p>


</div>


</div>


</div>








{/* NAVIGATION */}



<nav className="space-y-2">


<p
className="
text-xs
uppercase
tracking-widest
text-slate-500
mb-4
"
>

Workspace

</p>




{
links.map(item=>{


const Icon=item.icon;


return (

<NavLink

key={item.path}

to={item.path}

onClick={()=>setOpen(false)}

className={({isActive})=>`

group

flex

items-center

gap-3

px-4

py-3

rounded-2xl

transition-all

duration-300


${isActive

?

`
bg-gradient-to-r
from-violet-500/20
to-indigo-500/20

border
border-violet-400/20

text-violet-300

shadow-lg
shadow-violet-500/10

`

:

`
text-slate-400

hover:bg-white/5

hover:text-white

`

}

`}

>


<Icon

size={20}

className="
group-hover:scale-110
transition
"

/>


<span className="text-sm font-medium">

{item.name}

</span>



</NavLink>


)


})

}



</nav>








{/* USER CARD */}



<div
className="
absolute
bottom-6
left-6
right-6
"
>


<div

className="
p-4

rounded-3xl

bg-gradient-to-br

from-white/10

to-white/5

border

border-white/10

backdrop-blur-xl
"

>


<div className="
flex
items-center
gap-3
">


<div

className="
w-10
h-10
rounded-full

bg-gradient-to-br
from-violet-500
to-indigo-500

flex
items-center
justify-center

font-bold
"

>

{
(profile?.fullName || "G")
.charAt(0)
.toUpperCase()
}

</div>



<div>


<p
className="
text-sm
font-semibold
"
>

{
profile?.fullName || "Guest"
}

</p>


<p
className="
text-xs
text-slate-400
"
>

AI Career Explorer

</p>


</div>


</div>



</div>


</div>





</aside>









{/* MAIN CONTENT */}



<div className="
flex-1
min-w-0
"
>






<header

className="
h-20

flex

items-center

justify-between

px-6
md:px-10

border-b

border-white/10

bg-slate-950/60

backdrop-blur-xl

sticky

top-0

z-20
"

>





<div className="
flex
items-center
gap-4
"
>


<button

onClick={()=>setOpen(true)}

className="
md:hidden
p-3
rounded-xl
bg-white/10
"

>

<Menu size={20}/>


</button>




<div

className="
hidden
md:flex

items-center

gap-3

px-4

py-3

rounded-2xl

bg-white/5

border

border-white/10

w-80
"

>


<Search
size={18}
className="text-slate-400"
/>


<input

value={search}

onChange={
e=>setSearch(e.target.value)
}

onKeyDown={handleSearch}

placeholder="Search your career..."

className="
bg-transparent
outline-none
text-sm
w-full
placeholder:text-slate-500
"

/>


</div>


</div>







<div className="relative">


<button

onClick={()=>setNotifications(!notifications)}

className="
relative
p-3
rounded-2xl
bg-white/5
border
border-white/10
hover:bg-white/10
transition
"

>

<Bell size={20}/>


<span

className="
absolute
top-2
right-2
w-2
h-2
rounded-full
bg-violet-400
"

/>


</button>




{
notifications &&

<div

className="
absolute
right-0
mt-3
w-72
rounded-2xl
bg-slate-900
border
border-white/10
p-4
shadow-xl
"

>


<h3 className="font-bold">

Notifications

</h3>


<div className="
mt-4
space-y-3
text-sm
text-slate-300
">


<p>
✨ AI career analysis updated
</p>


<p>
🚀 New roadmap generated
</p>


<p>
🎯 Skill gaps ready
</p>


</div>


</div>

}



</div>




</header>








<main

className="
p-6

md:p-10

relative

z-10
"

>

{children}

</main>





</div>




</div>


)


}