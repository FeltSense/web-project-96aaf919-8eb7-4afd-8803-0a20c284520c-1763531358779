import React from 'react';

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">Client Testimonials</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Hear from our amazing members who have transformed their lives at FitForce Gym
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="flex text-yellow-400 mb-4 text-xl">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-700 italic mb-6">
              "FitForce Gym completely changed my life! The trainers are incredibly knowledgeable and supportive. I've lost 30 pounds and gained so much confidence. This is more than a gym, it's a family!"
            </p>
            <div className="flex items-center">
              <img 
                src="https://i.pravatar.cc/150?img=33" 
                alt="Sarah Mitchell" 
                className="w-12 h-12 rounded-full mr-3 object-cover"
              />
              <div>
                <p className="font-bold text-gray-900">Sarah Mitchell</p>
                <p className="text-gray-600 text-sm">Marketing Manager</p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="flex text-yellow-400 mb-4 text-xl">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-700 italic mb-6">
              "Best investment I've ever made! The equipment is top-notch, classes are diverse and challenging, and the community is amazing. I've been a member for 2 years and still love it!"
            </p>
            <div className="flex items-center">
              <img 
                src="https://i.pravatar.cc/150?img=12" 
                alt="Marcus Johnson" 
                className="w-12 h-12 rounded-full mr-3 object-cover"
              />
              <div>
                <p className="font-bold text-gray-900">Marcus Johnson</p>
                <p className="text-gray-600 text-sm">Software Engineer</p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="flex text-yellow-400 mb-4 text-xl">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-700 italic mb-6">
              "I was intimidated by gyms before, but FitForce made me feel welcome from day one. The personal training sessions helped me achieve my fitness goals faster than I ever imagined possible!"
            </p>
            <div className="flex items-center">
              <img 
                src="https://i.pravatar.cc/150?img=47" 
                alt="Emily Rodriguez" 
                className="w-12 h-12 rounded-full mr-3 object-cover"
              />
              <div>
                <p className="font-bold text-gray-900">Emily Rodriguez</p>
                <p className="text-gray-600 text-sm">Teacher</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-700 text-lg mb-4">Ready to start your transformation?</p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 shadow-md hover:shadow-lg">
            Join FitForce Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
