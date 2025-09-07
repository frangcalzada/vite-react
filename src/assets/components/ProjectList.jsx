function ProjectList() {
  const projects = [
    {
      name: "Secure Notes Project ",
      description:
        "Full Stack Secure Project Using Spring Boot, Spring Security 6, Multi-Factor Authentication, Password Security, JWT, AWS",
      link: "https://github.com/frangcalzada/SecureNotesProject",
    },
    {
      name: "RRHH Spring Project",
      description: "RR HH System Project with Spring Boot, JPA And Hibernate",
      link: "https://github.com/frangcalzada/Recursos-Humanos-Spring",
    },
    {
      name: "ZonaFit Project",
      description:
        "GYM Management Project with Java, JavaFX/Swing, Spring Boot + JSF + PrimeFaces ",
      link: "https://github.com/frangcalzada/ZonaFitWeb",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <h2>Projects</h2>
      <div className="projects-list">
        {projects.map((project, index) => (
          <div key={index} className="project-item">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
export default ProjectList;
