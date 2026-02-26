
import Layout from '../components/Layout';

const About = () => {
  return (
    <Layout>
      <div className="min-h-screen py-20 px-6 page-transition">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="neon-text">Me</span>
            </h1>
            <div className="w-24 h-1 bg-neon-gradient mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center">
              <div className="w-80 h-80 glass-effect glow-border rounded-2xl flex items-center justify-center animate-fade-in-scale">
                <div className="w-72 h-72 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-xl flex items-center justify-center">
                  <span className="text-8xl font-bold text-dark-primary">Sathish Kumar M</span>
                </div>
              </div>
            </div>

            {/* About Content */}
            <div className="space-y-8 animate-slide-in-right">
              <div className="glass-effect p-8 rounded-2xl glow-border card-hover">
                <h2 className="text-2xl font-bold text-neon-cyan mb-4">Personal Profile</h2>
                <p className="text-gray-300 leading-relaxed">
                  I'm Sathish Kumar M, a passionate JavaScript Developer with a strong foundation in 
                  both frontend and full-stack development. As a recent graduate with a B.Tech in 
                  Artificial Intelligence and Machine Learning, I bring fresh perspectives and 
                  cutting-edge knowledge to every project.
                </p>
              </div>

              <div className="glass-effect p-8 rounded-2xl glow-border card-hover">
                <h2 className="text-2xl font-bold text-neon-purple mb-4">Education</h2>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-white">B.Tech in Artificial Intelligence and Machine Learning</h3>
                  <p className="text-gray-400">Fresh Graduate | Ready to make an impact</p>
                </div>
              </div>

              <div className="glass-effect p-8 rounded-2xl glow-border card-hover">
                <h2 className="text-2xl font-bold text-neon-pink mb-4">What Sets Me Apart</h2>
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-neon-cyan rounded-full animate-glow-pulse"></div>
                    <span className="text-gray-300">Creative mindset with innovative solutions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-neon-purple rounded-full animate-glow-pulse" style={{ animationDelay: '0.5s' }}></div>
                    <span className="text-gray-300">Highly adaptable to new technologies</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-neon-pink rounded-full animate-glow-pulse" style={{ animationDelay: '1s' }}></div>
                    <span className="text-gray-300">Strong collaborative attitude</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-neon-blue rounded-full animate-glow-pulse" style={{ animationDelay: '1.5s' }}></div>
                    <span className="text-gray-300">Eager to apply web development expertise</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
