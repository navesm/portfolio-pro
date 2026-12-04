import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      <p className="section-label">About</p>
      <h2>I bring a systems mindset to software, data, and AI.</h2>
      <p>
        I like building software that actually works under real constraints. I’m interested in software engineering, applied AI, and product thinking.
      </p>
      <p>
        I’m currently completing a B.S. in Computer Science (Software Engineering concentration) with a minor in Applied Mathematics at Southern New Hampshire University, where I maintain a 3.85 GPA and expect to graduate in February 2027.
      </p>
      <p>
        Most of my background is in high-volume operations—warehousing, order processing, and systems that have to stay accurate under pressure. That experience shapes how I approach software: I care about reliability, clear processes, and making things that don’t fall apart when people actually use them.
      </p>
      <p>
        Right now I’m focused on full-stack development and applied projects. I enjoy connecting interfaces to solid backends, working with data, and figuring out how to automate or simplify real workflows
      </p>
      <ul className="about-highlights">
        <li>Full-stack web development (React, Python, Node.js, MEAN stack, modern APIs)</li>
        <li>ML and AI demos with Python, Streamlit, and Hugging Face concepts</li>
        <li>Software design, databases, testing, and system reliability</li>
        <li>Practical data science and visualization</li>
      </ul>
    </div>
  );
}

export default About;