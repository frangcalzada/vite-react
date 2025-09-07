function About(props) {
  
    return (
        <section id="about" className="about-section">
        <h2>About Me</h2>
        <p>
          Hi! I'm {props.name}, a passionate {props.profession}. I love building
          applications that solves real world user problems.
        </p>
      </section>
    );
}

export default About;