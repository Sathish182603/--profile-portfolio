
import { Link } from 'react-router-dom';
import { Github, Code, Sparkles } from 'lucide-react';
import Layout from '../components/Layout';

const Home = () => {
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center px-6 page-transition relative overflow-hidden">
        {/* Enhanced Background Effects */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-96 h-96 bg-neon-cyan/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-neon-purple/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-5 w-64 h-64 bg-neon-pink/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-10 right-1/4 w-48 h-48 bg-neon-blue/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="text-center space-y-12">
            {/* Enhanced Profile Image with Your Photo */}
            <div className="flex justify-center mb-12">
              <div className="relative group">
                <div className="w-56 h-56 rounded-full glass-effect glow-border flex items-center justify-center animate-float relative overflow-hidden">
                  <div className="absolute inset-0 bg-neon-gradient opacity-20 rounded-full animate-glow-pulse"></div>
                  <img 
                    src="/lovable-uploads/388fcce1-1e0c-4f2c-ba93-75886c1ef7df.png" 
                    alt="Sathish Kumar M"
                    className="w-52 h-52 rounded-full object-cover relative z-10 border-4 border-neon-cyan/30"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-t from-neon-cyan/20 to-transparent"></div>
                </div>
                
                {/* Floating Code Icons */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-neon-gradient rounded-full flex items-center justify-center animate-bounce">
                  <Code className="text-dark-primary" size={20} />
                </div>
                <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-neon-purple rounded-full flex items-center justify-center animate-pulse">
                  <Sparkles className="text-white" size={16} />
                </div>
              </div>
            </div>

            {/* Enhanced Hero Text */}
            <div className="space-y-8">
              <div className="relative">
                <h1 className="text-6xl md:text-8xl font-bold animate-slide-up">
                  Hi, I'm <span className="neon-text animate-neon-flicker">Sathish Kumar M</span>
                </h1>
                <div className="absolute -inset-8 bg-neon-gradient opacity-10 blur-3xl rounded-full"></div>
              </div>
              
              <div className="relative">
                <p className="text-2xl md:text-3xl text-gray-300 animate-slide-up font-light tracking-wide" style={{ animationDelay: '0.2s' }}>
                  <span className="text-neon-cyan font-semibold">JavaScript Developer</span> | 
                  <span className="text-neon-purple font-semibold"> Frontend Developer</span> | 
                  <span className="text-neon-pink font-semibold"> Full Stack Enthusiast</span>
                </p>
              </div>

              <div className="max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
                  I love designing <span className="text-neon-cyan font-semibold">beautiful, user-friendly websites</span>. 
                  I enjoy turning ideas into <span className="text-neon-purple font-semibold">clean, functional designs</span> 
                  that look great on any device. Let's <span className="text-neon-pink font-semibold">create something amazing</span> together!
                </p>
              </div>

              {/* Enhanced CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
                <Link
                  to="/projects"
                  className="group px-10 py-5 bg-neon-gradient text-dark-primary font-bold rounded-2xl hover-glow transition-all duration-300 hover:scale-110 flex items-center gap-3 text-lg shadow-2xl"
                >
                  <Sparkles size={24} className="group-hover:animate-spin" />
                  View My Work
                </Link>
                
                <Link
                  to="/contact"
                  className="px-10 py-5 glass-effect glow-border text-neon-cyan font-bold rounded-2xl hover-glow transition-all duration-300 hover:scale-110 flex items-center gap-3 text-lg backdrop-blur-lg"
                >
                  <Code size={24} />
                  Let's Connect
                </Link>
                
                <a
                  href="https://github.com/Sathish182603/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white font-bold rounded-2xl hover:from-purple-700 hover:via-pink-700 hover:to-red-700 transition-all duration-300 hover:scale-110 flex items-center gap-3 text-lg shadow-2xl"
                >
                  <Github size={24} className="hover:animate-pulse" />
                  Visit GitHub
                </a>
              </div>

              {/* Enhanced GitHub Stats Card */}
              <div className="mt-16 animate-slide-up" style={{ animationDelay: '0.8s' }}>
                <div className="glass-effect p-8 rounded-3xl glow-border inline-block relative group">
                  <div className="absolute inset-0 bg-neon-gradient opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500"></div>
                  <div className="flex items-center gap-6 relative z-10">
                    <div className="relative">
                      <Github className="text-neon-cyan animate-glow-pulse" size={48} />
                      <div className="absolute inset-0 bg-neon-cyan/20 rounded-full blur-lg animate-pulse"></div>
                    </div>
                    <div className="text-left">
                      <h3 className="text-2xl font-bold text-white mb-2">Check out my code</h3>
                      <p className="text-gray-400 text-lg">
                        <span className="text-neon-cyan font-semibold">5+ Projects</span> • 
                        <span className="text-neon-purple font-semibold"> Open Source Contributions</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Skills Preview */}
              <div className="mt-20 animate-slide-up" style={{ animationDelay: '1s' }}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                  {['React', 'Node.js', 'JavaScript', 'Python'].map((skill, index) => (
                    <div 
                      key={skill}
                      className="glass-effect p-6 rounded-2xl glow-border hover:scale-105 transition-all duration-300 group"
                      style={{ animationDelay: `${1.2 + index * 0.1}s` }}
                    >
                      <div className="text-lg font-semibold text-white group-hover:text-neon-cyan transition-colors duration-300">
                        {skill}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Decorative Elements */}
        <div className="absolute top-1/4 right-20 w-2 h-20 bg-neon-gradient rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute bottom-1/4 left-20 w-2 h-16 bg-neon-purple rounded-full opacity-60 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-10 w-1 h-12 bg-neon-pink rounded-full opacity-60 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </Layout>
  );
};

export default Home;
