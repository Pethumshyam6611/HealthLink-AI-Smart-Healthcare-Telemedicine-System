import { Link } from 'react-router-dom';
import { Video, Bot, Calendar, FileText, Shield, Clock } from 'lucide-react';

const Landing = () => {
  const features = [
    {
      icon: Calendar,
      title: 'Easy Appointment Booking',
      description: 'Book appointments with top doctors in just a few clicks',
    },
    {
      icon: Video,
      title: 'Video Consultations',
      description: 'Attend secure video calls with healthcare professionals',
    },
    {
      icon: Bot,
      title: 'AI Health Assistant',
      description: 'Get instant health insights powered by Google Gemini AI',
    },
    {
      icon: FileText,
      title: 'Electronic Health Records',
      description: 'Access your medical history anytime, anywhere',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your health data is encrypted and HIPAA compliant',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock assistance for your healthcare needs',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-teal-50">
      {/* Hero Section */}
      <header className="container mx-auto px-4 py-8">
        <nav className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary-600">HealthLink AI</h1>
          <div className="flex gap-4">
            <Link
              to="/login"
              className="px-6 py-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-6 py-2 bg-primary-500 text-white rounded-card hover:bg-primary-600 transition-colors font-medium"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Content */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
          Your Health,
          <br />
          <span className="text-primary-600">Smarter & Closer</span>
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Experience the future of healthcare with AI-powered insights, seamless telemedicine,
          and comprehensive health management—all in one platform.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/register"
            className="px-8 py-4 bg-primary-500 text-white rounded-card hover:bg-primary-600 transition-colors font-medium text-lg shadow-card-hover"
          >
            Start Your Journey
          </Link>
          <Link
            to="/login"
            className="px-8 py-4 bg-white text-primary-600 rounded-card hover:bg-gray-50 transition-colors font-medium text-lg shadow-card border-2 border-primary-500"
          >
            I'm a Doctor
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h3 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Everything You Need for Better Health
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-card shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-card flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="bg-gradient-to-r from-primary-500 to-teal-500 rounded-card p-12 text-white">
          <h3 className="text-4xl font-bold mb-4">Ready to Transform Your Healthcare?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of patients and doctors already using HealthLink AI
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-4 bg-white text-primary-600 rounded-card hover:bg-gray-100 transition-colors font-medium text-lg"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-gray-600">
        <p>&copy; 2024 HealthLink AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Landing;
