import projects from "../data/projects";
import Card from "./Card";

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 px-8 bg-slate-900"
    >
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        My Projects
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {projects.map((project) => (
          <Card
            key={project.id}
            image={project.image}
            title={project.title}
            description={project.description}
          />
        ))}

      </div>
    </section>
  );
};

export default Projects;