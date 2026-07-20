export default function Card({
children,
className=""
}) {


return (

<div

className={`
rounded-3xl
border
border-white/10
bg-white/[0.05]
backdrop-blur-xl
p-6
shadow-xl
card-hover
${className}

`}

>

{children}

</div>

)

}