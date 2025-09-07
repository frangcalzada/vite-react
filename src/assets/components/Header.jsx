function Header(props) {

    return (
        <header className="header">
            <h1>{props.name}</h1>
            <p>{props.profession}</p>
            <nav>
                <a href="#about-section">About Me</a>
                <a href="#projects-section">Projects</a>
                <a href="#contact-section">Contact</a>
            </nav>
        </header>
    );
}

export default Header;
