import { User } from "lucide-react";
import Section from "./Section";
import { BookOpen } from "lucide-react";
import Graduation from "./Graduation";

const Education = () => {
  return (
    <Section icon={<BookOpen />} sectionTitle={"Education"}>
      <Graduation
        title="Bachelor of Technology"
        school="Meerut Institute Of Engineering And Technology"
        year="2022-2026"
      />
      <Graduation
        title="Intermediate (XII)"
        school="Dev Nagri Inter College"
        year="2021"
      />
    </Section>
  );
};

export default Education;
