import { User } from 'lucide-react';
import Section from "../Section"
import { Briefcase } from 'lucide-react';
import Project from './Project';


const Projects=()=>{
    const projectList = [
        {
            title:"Weather Web Application",
            desc: "A responsive weather web app displaying real-time forecasts, temperature, humidity, and location-based updates using modern APIs and sleek UI.",
            tech: ["React.js" , "Node.js", "Express.js"]
        },
        
        {
            title:"E-commerce Website",
            desc: "A sleek, responsive e-commerce web app enabling users to browse products, add to cart, and securely checkout with real-time inventory, user authentication, and admin dashboard for order management.",
            tech: ["React.js" , "Node.js", "Express.js", "MongoDB"]
        }
    ]
    return (
    <Section icon={<Briefcase />} sectionTitle={"Projects "}>
        {projectList.map(project => <Project title={project.title} desc = {project.desc} tech = {project.tech}/>)}
    </Section>
    );
    
};

export default Projects;