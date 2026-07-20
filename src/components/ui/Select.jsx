export default function Select({
label,
value,
onChange,
options=[]
}){


return (

<div className="space-y-2">


<label
className="
text-sm
font-medium
text-slate-300
"
>

{label}

</label>


<select

value={value}

onChange={onChange}

className="
w-full
rounded-2xl
bg-white/5
border
border-white/10
px-5
py-4
text-white
outline-none
focus:border-violet-500
"

>


{options.map(option=>(

<option
key={option}
value={option}
className="text-black"
>

{option}

</option>

))}


</select>


</div>

)

}