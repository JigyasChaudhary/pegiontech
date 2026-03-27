const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              We Craft Digital <br />
              <span className="text-blue-600">Experiences That Matter</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Full-stack development specialists focused on building modern web applications, mobile solutions, AI/ML integration, and compelling content that drives results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center">
                Start Your Project
              </a>
              <a href="#about" className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition text-center">
                View Our Work
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12">
              <div>
                <h3 className="text-3xl font-bold text-gray-900">10+</h3>
                <p className="text-gray-600">Projects Delivered</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">10+</h3>
                <p className="text-gray-600">Happy Clients</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">3+</h3>
                <p className="text-gray-600">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 h-96 flex items-center justify-center">
            <div className="text-center">
              <img src="/pegion-logo.svg" alt="Pegiontech" className="w-32 h-32 mx-auto mb-4" />
              <p className="text-gray-600">Digital Innovation at its Best</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
