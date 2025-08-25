
import List from "./List";
import Section from "./Section";
import { Award } from 'lucide-react';


const ExtraCirricular=()=>{
    const extraCirr= ["none"];
    return (
        
    <Section icon={<Award />} sectionTitle={"ExtraCirricular"}>
       <List items={extraCirr} />
    </Section>
    );
    
};

export default ExtraCirricular;