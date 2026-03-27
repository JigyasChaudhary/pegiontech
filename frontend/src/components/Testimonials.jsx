const Testimonials = () => {
  const testimonials = [
    {
      quote: "Pegiontech delivered exactly what we needed: speed, polish, and a site that actually converts.",
      author: "Client 1",
      role: "Product Manager"
    },
    {
      quote: "Outstanding team! They understood our vision and executed it flawlessly within the timeline.",
      author: "Client 2",
      role: "CEO"
    },
    {
      quote: "Great communication, excellent technical skills, and a genuine care for our success.",
      author: "Client 3",
      role: "Founder"
    }
  ]

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Client words</h2>
          <p className="text-lg text-gray-600">Proof over promises. Real results from real teams.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition">
              <div className="flex items-start space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.quote}"</p>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.author}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
