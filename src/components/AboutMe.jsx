import { User } from 'lucide-react';
import Section from "./Section"


const AboutMe=()=>{
    return (
        <div className='mt-6'>
    <Section icon={<User />} sectionTitle={"About Me"}>
        <p>
                    Proficient Full Stack Developer with expertise in the MERN stack and strong problem-solving skills.
        Skilled in crafting responsive user interfaces with React, developing robust server-side APIs with
        Node.js and Express, and managing databases with MongoDB. Adept at transforming complex
        requirements into high-performance, user-centric solutions with a strong commitment to clean,
        scalable code.
        </p>
    </Section>
    </div>
    );
    
};

export default AboutMe;