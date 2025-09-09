import { motion } from "framer-motion"

const Hero = () => {
  return (
    <section className="h-screen bg-gradient-to-b from-violet-900 to-black flex xl:flex-row flex-col-reverse items-center justify-between lg:px-24 px-10 relative overflow-hidden ">
        { /* left side */}
        <div className="z-40 xl:mb-0 mb-[20%]">
            <motion.h1 
            initial={{ opacity : 0, y: 80 }}
            animate={{ opacity: 1, y: 0}}
            transition={{
                type: "spring",
                stiffness: 40,
                damping: 25,
                delay: 1.3,
                duration: 1.5,
            }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold z-10 mb-6">
                MOHD. SHEHZAN <br /> WEB DEVLOPER(MERN)
            </motion.h1>
            <motion.p
            initial={{ opacity : 0, y: 80 }}
            animate={{ opacity: 1, y: 0}}
            transition={{
                type: "spring",
                stiffness: 40,
                damping: 25,
                delay: 1.8,
                duration: 1.5,
            }}
            className="text-xl md:text-xl lg:text-1xl text-purple-200 max-w-2xl">
                I am a passionate MERN Stack Developer who loves transforming ideas into interactive and scalable web applications. <br />
                With expertise in MongoDB, Express.js, React.js, and Node.js, I build seamless solutions that combine clean design with powerful functionality. <br />
                I enjoy crafting dynamic user interfaces, developing secure backends, and managing databases efficiently.<br />
                My focus is always on writing clean, maintainable code and creating web experiences that are fast, responsive, and user-friendly.  <br />
                I am constantly learning and exploring new technologies to deliver innovative and impactful solutions.
            </motion.p>
        </div>
        { /* right side */}
        <motion.img 
        initial={{ opacity : 0, y: 80 }}
        animate={{ opacity: 1, y: 0}}
        transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 1.3,
            duration: 1.5,
        }}
        className="w-120 h-120 md:w-150 md:h-150 rounded-full object-cover border-4 border-indigo-600 shadow-lg" src="sheh.jpeg"/>
    </section>
)                             
}

export default Hero