import "./App.css";
import Header from "./assets/components/Header";
import About from "./assets/components/About";
import ProjectList from "./assets/components/ProjectList";
import Contact from "./assets/components/Contact";
import Footer from "./assets/components/Footer";
import PropTypes from "prop-types";

function App() {
  const name = "Francisco Garcia";
  const profession = "Software Engineer";

  return (
    <div className="App">
      {/* Header Section */}
      <Header name={name} profession={profession}/>

      {/* About Me Section */}
      <About name={name} profession={profession}/>

      {/* Projects Section */}
      <ProjectList />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}

      <Footer name={name} />
    </div>
  );
}

App.PropTypes = {
  name: PropTypes.string.isRequired,
  profession: PropTypes.string.isRequired,
};

export default App;
