const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Pegiontech</h2>
            <p className="text-gray-600 mb-4 text-lg">
              We're a compact, senior team focused on outcomes over hand-waving. We design and build clean, performant websites that clarify your product and move your metrics.
            </p>
            <p className="text-gray-600 mb-6">
              With 3+ years of experience, we've successfully delivered 10+ projects for ambitious clients across various industries. Our approach combines technical excellence with business understanding.
            </p>

            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <div className="flex items-center space-x-4">
                <div className="text-3xl">⏱️</div>
                <div>
                  <h4 className="font-semibold text-gray-900">Turnaround</h4>
                  <p className="text-gray-600">3-6 weeks</p>
                </div>
              </div>
            </div>

            <a href="#contact" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition inline-block">
              Let's Work Together
            </a>
          </div>

          {/* Image Placeholder */}
          <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <p className="text-gray-600 text-lg">Creative Team Collaboration</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
