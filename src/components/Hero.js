import React from 'react';
import '../App.css';
import { Link } from 'react-scroll'
import Typed from "react-typed";

function Hero() {
    return (
        <section id="hero" className="container">
            <div className="row">
                <div id="card" className="card text-center">
                    <div className="card-header">
                        {/* <div className="profile-img"></div> */}
                        <div className="header-description">
                            <h1>Ashwini Dhamankar</h1>
                            <Typed className={"descriptionTyped"} strings={["Full Stack Developer", "Front End Developer", "Software Developer", " Generative AI Developer"]} typeSpeed={40} backSpeed={50}
                                loop />
                            <div className="social-icons">
                                <span>
                                    <a href="https://github.com/ashDhamankar" target="_blank" rel="noreferrer"><i className="fa fa-github"></i></a>
                                </span>
                                <span>
                                    <a href="https://www.linkedin.com/in/ashwini-dhamankar/" target="_blank" rel="noreferrer"><i
                                        className="fa fa-linkedin"></i></a>
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="card-body">
                        <h2 className="card-title">About me</h2>
                        <p className="card-text">
                       Hi 👋🏼, I'm Ashwini — a Senior Full-Stack Developer and AWS Certified Generative AI Developer with 10+ years of experience building scalable, high-performance web applications for leading financial institutions, including JPMorgan Chase, BNY Mellon, Credit Suisse, Bank of America, and Wells Fargo.
<br/>I specialize in React, Angular, TypeScript, and Java/Spring Boot, with deep experience in micro-frontend architecture, REST and GraphQL APIs, and cloud-native delivery on AWS. I also apply Generative AI and LLM-powered tooling across the development lifecycle to ship faster while meeting enterprise security and quality standards.
<br/>I care about building software that is not only robust and accessible, but genuinely intuitive for the people who use it.
<br/>Open to new opportunities. Feel free to reach out!
                    </p>
                        <a href="https://docs.google.com/document/d/1qyT2kOCqtxXhclYtwgDhW3iHw3HmC7S8Q5eLw0Wlkz0/edit?usp=drive_link" target="_blank" rel="noreferrer" id="download" className="btn  hero-btn">Download Resume</a>
                        <Link to="projects" spy={true} smooth={true} className="btn hero-btn">My Projects</Link>
                    </div>
                </div>
            </div>
            <Link to="education" spy={true} smooth={true}>
                <div onclick="smoothScroll()" type="button" id="scroll-down" className="scroll-down">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </Link>
        </section>
    );
}

export default Hero;
