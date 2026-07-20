export default function Input({
label,
placeholder,
value,
onChange,
type="text"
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


<input

type={type}

value={value}

onChange={onChange}

placeholder={placeholder}

className="
w-full
rounded-2xl
bg-white/5
border
border-white/10
px-5
py-4
text-white
placeholder:text-slate-500
outline-none
transition
focus:border-violet-500
focus:ring-2
focus:ring-violet-500/30
"

/>


</div>

)

}