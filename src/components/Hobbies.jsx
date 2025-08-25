import List from "./List";
import Section from "./Section";
import { Heart } from 'lucide-react';


const Hobbies=()=>{
    const hobbies = ["Cooking", "Watching Movies"]
    return (
    <Section icon={<Heart />} sectionTitle={"Hobbies & Intrests"}>
        <List items={hobbies} />
        
    </Section>
    );
    
};

export default Hobbies;