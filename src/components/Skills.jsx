import Section from "./Section"
import { Code } from 'lucide-react';
import Pill from './Pill';


const Skills=()=>{
    const skills =["HTML", "CSS", "JavaScript", "React", "Node.js","Express", "MongoDB", "Java", "MySql"]
    return (
    <Section icon={<Code />} sectionTitle={"Skills"}>
        {skills.map((skill)=>{return <Pill key={skill} title={skill}/>})}
       
    </Section>
    );
    
};

export default Skills;