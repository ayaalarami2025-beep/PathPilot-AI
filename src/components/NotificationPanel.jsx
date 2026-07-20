import { useState } from "react";
import { Bell } from "lucide-react";


export default function NotificationPanel(){

const [open,setOpen]=useState(false);


const notifications=[
"Your AI roadmap is ready",
"Machine Learning is your next skill gap",
"Complete your profile to improve accuracy"
];


return (

<div className="relative">


<button

onClick={()=>setOpen(!open)}

className="
relative
p-3
rounded-xl
bg-white/5
hover:bg-white/10
"

>

<Bell size={20}/>


<span
className="
absolute
top-1
right-1
w-2
h-2
bg-red-500
rounded-full
"
/>


</button>




{
open && (

<div

className="
absolute
right-0
mt-3
w-80
rounded-2xl
bg-slate-900
border
border-white/10
p-4
shadow-xl
z-50
"

>


<h3 className="font-bold mb-3">
Notifications
</h3>



{
notifications.map((item,index)=>(

<div

key={index}

className="
p-3
rounded-xl
bg-white/5
mb-2
text-sm
text-slate-300
"

>

{item}

</div>

))

}


</div>

)

}



</div>

)

}