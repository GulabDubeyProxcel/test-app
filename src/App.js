import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (section) => {
    setActiveSection(section);
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-800 shadow-lg z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-blue-400">GD</div>
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="hover:text-blue-400 transition duration-200"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="hover:text-blue-400 transition duration-200"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('skills')}
                className="hover:text-blue-400 transition duration-200"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="hover:text-blue-400 transition duration-200"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="hover:text-blue-400 transition duration-200"
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-blue-900 via-gray-900 to-purple-900">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            Gulab Dubey
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Full Stack Developer | React Specialist | Problem Solver
          </p>
          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
            Building beautiful, responsive, and user-friendly web applications with modern technologies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition duration-200 transform hover:scale-105">
              View My Work
            </button>
            <button className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-gray-900 font-bold py-3 px-8 rounded-lg transition duration-200">
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-blue-400">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gradient-to-br from-blue-400 to-purple-400 p-1 rounded-lg">
                <div className="bg-gray-800 p-8 rounded-lg h-64 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full mx-auto mb-4"></div>
                    <p className="text-gray-400">Your Photo Here</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <p className="text-gray-300 text-lg mb-6">
                I'm a passionate Full Stack Developer with a keen interest in creating intuitive and scalable web applications. 
                With expertise in React, JavaScript, and modern web technologies, I love turning ideas into reality.
              </p>
              <p className="text-gray-300 text-lg mb-6">
                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
                or sharing knowledge with the developer community.
              </p>
              <div className="flex gap-4">
                <div>
                  <h3 className="text-blue-400 font-bold text-2xl">5+</h3>
                  <p className="text-gray-400">Projects Completed</p>
                </div>
                <div>
                  <h3 className="text-blue-400 font-bold text-2xl">2+</h3>
                  <p className="text-gray-400">Years Experience</p>
                </div>
                <div>
                  <h3 className="text-blue-400 font-bold text-2xl">10+</h3>
                  <p className="text-gray-400">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-blue-400">Skills</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="bg-gray-800 p-8 rounded-lg border border-blue-500 hover:border-purple-500 transition duration-200">
              <h3 className="text-2xl font-bold text-blue-400 mb-6">Frontend</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> React.js
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> JavaScript (ES6+)
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> Tailwind CSS
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> HTML5 & CSS3
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> Responsive Design
                </li>
              </ul>
            </div>

            {/* Backend */}
            <div className="bg-gray-800 p-8 rounded-lg border border-blue-500 hover:border-purple-500 transition duration-200">
              <h3 className="text-2xl font-bold text-blue-400 mb-6">Backend</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> Node.js
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> Express.js
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> MongoDB
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> RESTful APIs
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> Database Design
                </li>
              </ul>
            </div>

            {/* Tools & Others */}
            <div className="bg-gray-800 p-8 rounded-lg border border-blue-500 hover:border-purple-500 transition duration-200">
              <h3 className="text-2xl font-bold text-blue-400 mb-6">Tools & Others</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> Git & GitHub
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> Docker
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> VS Code
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> Postman
                </li>
                <li className="flex items-center">
                  <span className="text-purple-400 mr-3">✓</span> Agile/Scrum
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-4 bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-blue-400">Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 transition duration-200">
              <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-500"></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-blue-400 mb-3">E-Commerce Platform</h3>
                <p className="text-gray-300 mb-4">
                  A full-stack e-commerce solution with product catalog, shopping cart, and payment integration using React and Node.js.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">React</span>
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">Node.js</span>
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">MongoDB</span>
                </div>
                <button className="text-blue-400 hover:text-blue-300 font-semibold">View Project →</button>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 transition duration-200">
              <div className="h-48 bg-gradient-to-br from-purple-500 to-pink-500"></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-blue-400 mb-3">Task Management App</h3>
                <p className="text-gray-300 mb-4">
                  A collaborative task management tool with real-time updates, user authentication, and team collaboration features.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">React</span>
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">Firebase</span>
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">Tailwind</span>
                </div>
                <button className="text-blue-400 hover:text-blue-300 font-semibold">View Project →</button>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 transition duration-200">
              <div className="h-48 bg-gradient-to-br from-green-500 to-blue-500"></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-blue-400 mb-3">Weather Dashboard</h3>
                <p className="text-gray-300 mb-4">
                  A weather application that displays real-time weather data, forecasts, and location-based information.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">React</span>
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">API</span>
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">CSS3</span>
                </div>
                <button className="text-blue-400 hover:text-blue-300 font-semibold">View Project →</button>
              </div>
            </div>

            {/* Project 4 */}
            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 transition duration-200">
              <div className="h-48 bg-gradient-to-br from-yellow-500 to-orange-500"></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-blue-400 mb-3">Social Media Feed</h3>
                <p className="text-gray-300 mb-4">
                  A social media platform with user profiles, posts, comments, and likes built with React and Express.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">React</span>
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">Node.js</span>
                  <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-sm">PostgreSQL</span>
                </div>
                <button className="text-blue-400 hover:text-blue-300 font-semibold">View Project →</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-900 to-purple-900">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-blue-400">Let's Work Together</h2>
          <p className="text-gray-300 text-lg mb-12 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out to me!
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <a
              href="mailto:your.email@example.com"
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition duration-200 transform hover:scale-105"
            >
              Send Email
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-gray-900 font-bold py-3 px-8 rounded-lg transition duration-200"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-gray-900 font-bold py-3 px-8 rounded-lg transition duration-200"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-6 px-4 text-center text-gray-400 border-t border-gray-700">
        <p>&copy; 2026 Gulab Dubey. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
