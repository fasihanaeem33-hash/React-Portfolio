import skills from "../data/skills";
import Card from "./Card";

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-gray-100 py-20 px-8"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        My Skills
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {skills.map((skill) => (
          <Card
            key={skill.id}
            title={skill.title}
            description={skill.description}
          />
        ))}

      </div>
    </section>
  );
};

export default Skills;