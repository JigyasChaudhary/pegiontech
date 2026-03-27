const Services = () => {
  const services = [
    {
      icon: '🌐',
      title: 'Web Development',
      description: 'Modern, fast, and accessible websites built with React and best practices.'
    },
    {
      icon: '📱',
      title: 'Mobile Development',
      description: 'High-quality cross-platform apps with smooth UX and reliable performance.'
    },
    {
      icon: '🗄️',
      title: 'Oracle Apex Development',
      description: 'Low Code Development with PL/SQL for building web applications using Oracle Database.'
    },
    {
      icon: '🤖',
      title: 'AI/ML or GenAI',
      description: 'Integrate AI features like chat, summarization, and personalization into your product.'
    },
    {
      icon: '📈',
      title: 'SEO',
      description: 'Technical SEO and on-page improvements to grow qualified organic traffic.'
    },
    {
      icon: '✍️',
      title: 'Content Writing',
      description: 'Clear, compelling copy that explains your value and converts visitors.'
    }
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Services tailored for ambitious teams</h2>
          <p className="text-lg text-gray-600">From concept to launch, we deliver the essentials: clarity, speed, and polish.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
