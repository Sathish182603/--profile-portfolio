
import Layout from '../components/Layout';

const Services = () => {
  const services = [
    {
      title: 'Frontend Development',
      description: 'Building responsive and aesthetic user interfaces using modern frameworks.',
      icon: '🎨',
      features: ['React Applications', 'Responsive Design', 'Interactive UI/UX', 'Modern CSS'],
      color: 'neon-cyan'
    },
    {
      title: 'Full Stack Web Development',
      description: 'Complete web solutions from database to deployment with seamless integration.',
      icon: '🔧',
      features: ['MERN Stack', 'Database Design', 'API Development', 'Cloud Deployment'],
      color: 'neon-purple'
    },
    {
      title: 'Software Development',
      description: 'Custom software solutions tailored to meet specific business requirements.',
      icon: '💻',
      features: ['Custom Applications', 'System Integration', 'Performance Optimization', 'Maintenance'],
      color: 'neon-pink'
    },
    {
      title: 'JavaScript Development',
      description: 'Specialized JavaScript solutions for dynamic and interactive web experiences.',
      icon: '⚡',
      features: ['Vanilla JavaScript', 'ES6+ Features', 'DOM Manipulation', 'Async Programming'],
      color: 'neon-blue'
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen py-20 px-6 page-transition">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              My <span className="neon-text">Services</span>
            </h1>
            <div className="w-24 h-1 bg-neon-gradient mx-auto"></div>
            <p className="text-xl text-gray-400 mt-6 max-w-3xl mx-auto">
              Comprehensive development services to bring your digital vision to life with cutting-edge technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="glass-effect p-8 rounded-2xl glow-border card-hover animate-fade-in-scale group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-center mb-6">
                  <div className={`text-6xl mr-4 group-hover:animate-float`}>
                    {service.icon}
                  </div>
                  <h2 className={`text-2xl font-bold text-${service.color}`}>
                    {service.title}
                  </h2>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-white mb-3">Key Features:</h3>
                  {service.features.map((feature, featureIndex) => (
                    <div key={feature} className="flex items-center space-x-3">
                      <div className={`w-2 h-2 bg-${service.color} rounded-full animate-glow-pulse`}
                           style={{ animationDelay: `${featureIndex * 0.1}s` }}></div>
                      <span className="text-gray-400">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-700">
                  <button className={`w-full py-3 px-6 bg-${service.color}/20 text-${service.color} border border-${service.color}/50 rounded-xl hover:bg-${service.color}/30 transition-all duration-300 font-semibold`}>
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Process Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Development <span className="neon-text">Process</span>
              </h2>
              <div className="w-20 h-1 bg-neon-gradient mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {['Planning', 'Design', 'Development', 'Deployment'].map((step, index) => (
                <div
                  key={step}
                  className="text-center animate-slide-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="w-16 h-16 mx-auto mb-4 glass-effect rounded-full flex items-center justify-center glow-border">
                    <span className="text-2xl font-bold neon-text">{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{step}</h3>
                  <p className="text-gray-400 text-sm">
                    {index === 0 && 'Understanding requirements and project scope'}
                    {index === 1 && 'Creating wireframes and visual designs'}
                    {index === 2 && 'Writing clean, efficient code'}
                    {index === 3 && 'Testing and launching your project'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Services;
