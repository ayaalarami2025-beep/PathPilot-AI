import {Check} from "lucide-react";


export default function StepIndicator({
steps,
current
}){


return (

<div
className="
flex
items-center
justify-between
mb-10
"
>


{steps.map((step,index)=>{


const active=index===current;

const done=index<current;


return (

<div
key={step}
className="
flex
items-center
gap-3
"
>


<div
className={`
w-10
h-10
rounded-full
flex
items-center
justify-center
font-bold

${active || done
?
"bg-violet-600 text-white"
:
"bg-white/10 text-slate-400"
}

`}
>

{
done
?
<Check size={18}/>
:
index+1
}

</div>


<span
className="
hidden
md:block
text-sm
text-slate-300
"
>

{step}

</span>


</div>

)


})}


</div>

)

}