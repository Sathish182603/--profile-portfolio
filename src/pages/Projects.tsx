
import { Github, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const Projects = () => {
  const projects = [
    {
      title: 'Movie Recommendation System',
      description: 'A simple full-stack CRUD system for recommending movies with personalized suggestions.',
      tech: ['MERN Stack', 'MongoDB', 'Express', 'React', 'Node.js'],
      image: 'https://images.unsplash.com/photo-1489599117333-089e7c6bd54b?w=500&h=300&fit=crop',
      github: 'https://github.com/Sathish182603/',
      live: '#',
      color: 'neon-cyan'
    },
    {
      title: 'Travel Loop Website',
      description: 'A responsive travel guide platform featuring destinations, maps, and user inputs for trip planning.',
      tech: ['MERN Stack', 'React', 'Maps API', 'MongoDB'],
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=300&fit=crop',
      github: 'https://github.com/Sathish182603/',
      live: '#',
      color: 'neon-purple'
    },
    {
      title: 'Personal Portfolio Website',
      description: 'A complete personal branding project showcasing design and full-stack development skills.',
      tech: ['MERN Stack', 'React', 'Node.js', 'Tailwind CSS'],
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=500&h=300&fit=crop',
      github: 'https://github.com/Sathish182603/',
      live: '#',
      color: 'neon-pink'
    },
    {
      title: 'Blind Person Detection System',
      description: 'A deep learning-based system for analyzing blind person detection to reduce traffic accidents.',
      tech: ['Python', 'TensorFlow', 'Computer Vision', 'Deep Learning'],
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=300&fit=crop',
      github: 'https://github.com/Sathish182603/',
      live: '#',
      color: 'neon-blue'
    },
    {
      title: 'Lung Cancer Prediction Model',
      description: 'A machine learning solution that predicts disease patterns using environmental and medical data.',
      tech: ['Python', 'Scikit-learn', 'Pandas', 'Machine Learning'],
      image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&h=300&fit=crop',
      github: 'https://github.com/Sathish182603/',
      live: '#',
      color: 'neon-cyan'
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen py-20 px-6 page-transition relative overflow-hidden">
        {/* Enhanced Background Effects */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-neon-cyan/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 right-10 w-48 h-48 bg-neon-pink/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block">
              <h1 className="text-6xl md:text-8xl font-bold mb-8 relative">
                My <span className="neon-text animate-neon-flicker">Projects</span>
                <div className="absolute -inset-4 bg-neon-gradient opacity-20 blur-xl rounded-full"></div>
              </h1>
            </div>
            <div className="w-32 h-2 bg-neon-gradient mx-auto rounded-full mb-8 animate-glow-pulse"></div>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Showcasing innovative solutions through <span className="text-neon-cyan font-semibold">cutting-edge technology</span> 
              and <span className="text-neon-purple font-semibold">creative problem-solving</span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group relative glass-effect rounded-3xl overflow-hidden glow-border hover:shadow-[0_0_50px_rgba(0,255,255,0.4)] transition-all duration-500 hover:scale-105 animate-fade-in-scale"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Project Image with Enhanced Overlay */}
                <div className="relative overflow-hidden h-56">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-120"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-primary via-dark-primary/60 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-dark-primary/80"></div>
                  
                  {/* Floating Status Indicator */}
                  <div className="absolute top-6 right-6">
                    <div className={`w-4 h-4 bg-${project.color} rounded-full animate-glow-pulse shadow-lg`}></div>
                  </div>

                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-neon-gradient opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                </div>

                <div className="p-8 relative">
                  {/* Project Title with Enhanced Styling */}
                  <h3 className={`text-2xl font-bold mb-4 text-${project.color} group-hover:text-white transition-colors duration-300`}>
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {project.description}
                  </p>

                  {/* Enhanced Tech Stack Tags */}
                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-white/10 text-gray-300 rounded-full text-xs border border-white/20 hover:border-neon-cyan/50 hover:bg-neon-cyan/10 transition-all duration-300 backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Enhanced Action Buttons */}
                  <div className="flex space-x-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex-1 py-3 px-6 bg-${project.color}/20 text-${project.color} border border-${project.color}/50 rounded-xl hover:bg-${project.color}/40 hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all duration-300 text-center font-semibold flex items-center justify-center gap-2 backdrop-blur-sm`}
                    >
                      <Github size={18} />
                      GitHub
                    </a>
                    <a
                      href={project.live}
                      className="flex-1 py-3 px-6 bg-white/10 text-white border border-white/20 rounded-xl hover:bg-white/20 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-300 text-center font-semibold flex items-center justify-center gap-2 backdrop-blur-sm"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-2 -right-2 w-20 h-20 bg-neon-gradient opacity-0 group-hover:opacity-30 rounded-full blur-xl transition-opacity duration-500"></div>
                <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-neon-purple/30 opacity-0 group-hover:opacity-50 rounded-full blur-lg transition-opacity duration-500"></div>
              </div>
            ))}
          </div>

          {/* Enhanced Bottom Section */}
          <div className="mt-24 text-center">
            <div className="glass-effect p-12 rounded-3xl glow-border max-w-2xl mx-auto relative overflow-hidden">
              <div className="absolute inset-0 bg-neon-gradient opacity-5"></div>
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-4 neon-text">
                  Ready to Collaborate?
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  Let's build something amazing together
                </p>
                <Link
                  to="/contact"
                  className="px-10 py-4 bg-neon-gradient text-dark-primary font-bold rounded-xl hover-glow transition-all duration-300 hover:scale-105 inline-flex items-center gap-3 text-lg"
                >
                  Start a Project
                  <ExternalLink size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Projects;
