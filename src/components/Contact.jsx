import Section from "./Section";
import { Globe } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Github } from 'lucide-react';
import SocialMedia from "./SocialMedia";


const Contact=()=>{

    const socialLinks = [{icon: <Linkedin />, title:"Linkedin", link:"www.linkedin.com/in/deepak-gupta-427879280"},{
        icon: <Github />, title:"GitHub", link:"https://github.com/deepakgupta-1"
    }]

    return (<div className="pb-6">
    <Section icon={<Globe />} sectionTitle={"Contact&SocialMedia"}>
         <p className="text-gray-700 mb-4">
            E-mail: deepakgupta902765@gmail.com <br />
            Phone: +91 9027650960
         </p>
         {socialLinks.map(social=> <SocialMedia key={social.title} url={social.link} title={social.title} icon={social.icon} />)}
         
    </Section>
    </div>
    );
    
};

export default Contact;