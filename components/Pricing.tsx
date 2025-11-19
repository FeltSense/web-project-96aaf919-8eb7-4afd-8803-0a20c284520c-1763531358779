export default function Pricing() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">Membership Plans</h2>
        <p className="text-xl text-gray-600 text-center mb-12">Choose the perfect plan to achieve your fitness goals</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Basic Plan */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Basic</h3>
            <p className="text-gray-600 mb-6">Perfect for getting started</p>
            <p className="text-5xl font-bold text-gray-900 mb-2">$49<span className="text-xl text-gray-600 font-normal">/mo</span></p>
            <p className="text-sm text-gray-500 mb-8">Billed monthly</p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 font-bold text-xl mr-3">✓</span>
                Access to gym equipment
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 font-bold text-xl mr-3">✓</span>
                Locker room access
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 font-bold text-xl mr-3">✓</span>
                Free Wi-Fi
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 font-bold text-xl mr-3">✓</span>
                Mobile app access
              </li>
              <li className="flex items-center text-gray-400">
                <span className="text-gray-300 font-bold text-xl mr-3">✗</span>
                Group fitness classes
              </li>
              <li className="flex items-center text-gray-400">
                <span className="text-gray-300 font-bold text-xl mr-3">✗</span>
                Personal training
              </li>
            </ul>
            
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200">
              Choose Basic
            </button>
          </div>

          {/* Pro Plan - Featured */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-2xl p-8 transform md:scale-105 relative">
            <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 font-bold text-sm px-4 py-1 rounded-bl-lg rounded-tr-xl">
              POPULAR
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
            <p className="text-blue-100 mb-6">Most popular choice</p>
            <p className="text-5xl font-bold text-white mb-2">$79<span className="text-xl text-blue-100 font-normal">/mo</span></p>
            <p className="text-sm text-blue-200 mb-8">Billed monthly</p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-white">
                <span className="text-yellow-400 font-bold text-xl mr-3">✓</span>
                All Basic features
              </li>
              <li className="flex items-center text-white">
                <span className="text-yellow-400 font-bold text-xl mr-3">✓</span>
                Unlimited group classes
              </li>
              <li className="flex items-center text-white">
                <span className="text-yellow-400 font-bold text-xl mr-3">✓</span>
                Nutrition consultation
              </li>
              <li className="flex items-center text-white">
                <span className="text-yellow-400 font-bold text-xl mr-3">✓</span>
                Guest privileges (2/month)
              </li>
              <li className="flex items-center text-white">
                <span className="text-yellow-400 font-bold text-xl mr-3">✓</span>
                Sauna & steam room
              </li>
              <li className="flex items-center text-blue-200">
                <span className="text-blue-300 font-bold text-xl mr-3">✗</span>
                Personal training sessions
              </li>
            </ul>
            
            <button className="w-full bg-white hover:bg-gray-100 text-blue-600 font-semibold py-3 rounded-lg transition-colors duration-200">
              Choose Pro
            </button>
          </div>

          {/* Elite Plan */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Elite</h3>
            <p className="text-gray-600 mb-6">Ultimate fitness experience</p>
            <p className="text-5xl font-bold text-gray-900 mb-2">$129<span className="text-xl text-gray-600 font-normal">/mo</span></p>
            <p className="text-sm text-gray-500 mb-8">Billed monthly</p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 font-bold text-xl mr-3">✓</span>
                All Pro features
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 font-bold text-xl mr-3">✓</span>
                4 personal training sessions
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 font-bold text-xl mr-3">✓</span>
                Custom workout plans
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 font-bold text-xl mr-3">✓</span>
                Priority class booking
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 font-bold text-xl mr-3">✓</span>
                Unlimited guest privileges
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 font-bold text-xl mr-3">✓</span>
                Free merchandise & towels
              </li>
            </ul>
            
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200">
              Choose Elite
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">All plans include a 7-day free trial. No credit card required.</p>
          <p className="text-sm text-gray-500">Cancel anytime. No hidden fees.</p>
        </div>
      </div>
    </section>
  );
}