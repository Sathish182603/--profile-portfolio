
import Layout from '../components/Layout';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      color: 'neon-cyan',
      skills: [
        { name: 'HTML', level: 95 },
        { name: 'CSS', level: 90 },
        { name: 'JavaScript', level: 88 },
        { name: 'Java', level: 80 }
      ]
    },
    {
      title: 'Web Development',
      color: 'neon-purple',
      skills: [
        { name: 'React', level: 85 },
        { name: 'Node.js', level: 78 },
        { name: 'Bootstrap', level: 92 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'SQL', level: 82 },
        { name: 'MongoDB', level: 75 }
      ]
    },
    {
      title: 'Other Tools',
      color: 'neon-pink',
      skills: [
        { name: 'Git', level: 88 },
        { name: 'GitHub', level: 90 },
        { name: 'Canva', level: 85 }
      ]
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen py-20 px-6 page-transition">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              My <span className="neon-text">Skills</span>
            </h1>
            <div className="w-24 h-1 bg-neon-gradient mx-auto"></div>
            <p className="text-xl text-gray-400 mt-6 max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise and proficiency levels
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                className="glass-effect p-8 rounded-2xl glow-border card-hover animate-fade-in-scale"
                style={{ animationDelay: `${categoryIndex * 0.2}s` }}
              >
                <h2 className={`text-2xl font-bold mb-6 text-${category.color}`}>
                  {category.title}
                </h2>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium">{skill.name}</span>
                        <span className="text-gray-400 text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className={`bg-${category.color} h-2 rounded-full transition-all duration-1000 ease-out animate-glow-pulse`}
                          style={{
                            width: `${skill.level}%`,
                            animationDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.1)}s`
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Visual Elements */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {['JavaScript', 'React', 'Node.js', 'MongoDB'].map((tech, index) => (
              <div
                key={tech}
                className="text-center animate-float"
                style={{ animationDelay: `${index * 0.5}s` }}
              >
                <div className="w-20 h-20 mx-auto mb-4 glass-effect rounded-full flex items-center justify-center glow-border">
                  <span className="text-2xl font-bold neon-text">{tech.slice(0, 2)}</span>
                </div>
                <p className="text-gray-400 font-medium">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Skills;
