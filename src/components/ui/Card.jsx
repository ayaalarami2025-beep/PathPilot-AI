import { motion } from "framer-motion";


export default function Card({
children,
className=""
}) {


return (

<motion.div

initial={{
opacity:0,
y:20
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:0.4
}}

whileHover={{
y:-5
}}

className={`
rounded-3xl

bg-white/5
backdrop-blur-xl

border
border-white/10

shadow-xl

p-6

transition

${className}

`}

>

{children}

</motion.div>

)

}