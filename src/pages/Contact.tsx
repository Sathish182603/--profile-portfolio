
import { useState } from 'react';
import Layout from '../components/Layout';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: '📧',
      label: 'Email',
      value: 'sathishkumar262005@gmail.com',
      href: 'mailto:sathishkumar262005@gmail.com',
      color: 'neon-cyan'
    },
    {
      icon: '📱',
      label: 'Phone',
      value: '+91 9361975667',
      href: 'tel:+919361975667',
      color: 'neon-purple'
    },
    {
      icon: '🐙',
      label: 'GitHub',
      value: 'Sathish182603',
      href: 'https://github.com/Sathish182603/',
      color: 'neon-pink'
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen py-20 px-6 page-transition">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Get In <span className="neon-text">Touch</span>
            </h1>
            <div className="w-24 h-1 bg-neon-gradient mx-auto"></div>
            <p className="text-xl text-gray-400 mt-6 max-w-3xl mx-auto">
              Ready to start your next project? Let's discuss how we can bring your vision to life.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8 animate-slide-up">
              <div className="glass-effect p-8 rounded-2xl glow-border">
                <h2 className="text-3xl font-bold mb-6 neon-text">
                  Let's Connect
                </h2>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  I'm always excited to work on new projects and collaborate with amazing people. 
                  Whether you have a project in mind or just want to chat about technology, 
                  feel free to reach out!
                </p>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <a
                      key={info.label}
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center space-x-4 p-4 glass-effect rounded-xl hover-glow transition-all duration-300 card-hover group"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="text-3xl group-hover:animate-float">
                        {info.icon}
                      </div>
                      <div>
                        <p className={`text-${info.color} font-semibold`}>{info.label}</p>
                        <p className="text-gray-300">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="glass-effect p-6 rounded-2xl glow-border text-center">
                <h3 className="text-xl font-bold mb-4 text-white">Follow My Journey</h3>
                <div className="flex justify-center space-x-6">
                  <a
                    href="https://github.com/Sathish182603/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 glass-effect rounded-full flex items-center justify-center hover-glow transition-all duration-300 hover:scale-110"
                  >
                    <span className="text-xl">🐙</span>
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 glass-effect rounded-full flex items-center justify-center hover-glow transition-all duration-300 hover:scale-110"
                  >
                    <span className="text-xl">💼</span>
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 glass-effect rounded-full flex items-center justify-center hover-glow transition-all duration-300 hover:scale-110"
                  >
                    <span className="text-xl">🐦</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-slide-in-right">
              <form onSubmit={handleSubmit} className="glass-effect p-8 rounded-2xl glow-border space-y-6">
                <h2 className="text-3xl font-bold mb-6 neon-text">
                  Send Message
                </h2>

                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 transition-all duration-300"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 transition-all duration-300"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 transition-all duration-300 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-neon-gradient text-dark-primary font-semibold rounded-xl hover-glow transition-all duration-300 hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <div className="glass-effect p-8 rounded-2xl glow-border inline-block">
              <h2 className="text-2xl font-bold mb-4">
                Ready to start a project?
              </h2>
              <p className="text-gray-400 mb-6">
                Let's discuss your ideas and create something amazing together
              </p>
              <a
                href="mailto:sathishkumar262005@gmail.com"
                className="px-8 py-4 bg-neon-gradient text-dark-primary font-semibold rounded-xl hover-glow transition-all duration-300 hover:scale-105 inline-block"
              >
                Start Conversation
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
