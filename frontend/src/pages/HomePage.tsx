import { Link } from 'react-router-dom'
import { 
  BookOpen, 
  Clock, 
  BarChart3, 
  Users, 
  CheckCircle, 
  ArrowRight,
  Star,
  Target,
  Award
} from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'

const HomePage = () => {
  const { isAuthenticated } = useAuthStore()

  const features = [
    {
      icon: BookOpen,
      title: 'Comprehensive Question Bank',
      description: 'Access hundreds of carefully crafted TOGAF questions covering all domains',
    },
    {
      icon: Clock,
      title: 'Timed Mock Exams',
      description: 'Practice under real exam conditions with customizable time limits',
    },
    {
      icon: BarChart3,
      title: 'Detailed Analytics',
      description: 'Track your progress and identify areas for improvement',
    },
    {
      icon: Target,
      title: 'Focused Practice',
      description: 'Target specific categories and difficulty levels',
    },
  ]

  const benefits = [
    'Real exam-like questions and format',
    'Instant feedback and explanations',
    'Progress tracking and analytics',
    'Mobile-friendly responsive design',
    'Regular question updates',
    'Performance insights by category',
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="container py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Master Your{' '}
            <span className="text-primary-600">TOGAF</span>{' '}
            Certification
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Prepare for your TOGAF certification with confidence using our comprehensive 
            mock exam platform designed to simulate the real testing experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {isAuthenticated ? (
              <>
                <Link
                  to="/exam/config"
                  className="btn-primary btn-lg"
                >
                  Take Practice Exam
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/dashboard"
                  className="btn-secondary btn-lg"
                >
                  View Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/register"
                  className="btn-primary btn-lg"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/login"
                  className="btn-secondary btn-lg"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Choose Our Platform?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Built specifically for TOGAF certification preparation with features 
            that mirror the actual exam experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center">
              <div className="card-body">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary-50 py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-lg text-gray-700">Practice Questions</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">90%</div>
              <div className="text-lg text-gray-700">Pass Rate Improvement</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
              <div className="text-lg text-gray-700">Access Anywhere</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Everything You Need to Pass
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Our platform provides comprehensive preparation tools designed to help you 
              succeed on your TOGAF certification exam.
            </p>
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="card bg-gradient-to-br from-blue-50 to-primary-50">
              <div className="card-body text-center">
                <Award className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <div className="text-2xl font-bold text-primary-600 mb-1">TOGAF 9.2</div>
                <div className="text-sm text-gray-600">Certified Content</div>
              </div>
            </div>
            <div className="card bg-gradient-to-br from-green-50 to-emerald-50">
              <div className="card-body text-center">
                <Star className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <div className="text-2xl font-bold text-green-600 mb-1">4.8/5</div>
                <div className="text-sm text-gray-600">User Rating</div>
              </div>
            </div>
            <div className="card bg-gradient-to-br from-purple-50 to-indigo-50">
              <div className="card-body text-center">
                <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <div className="text-2xl font-bold text-purple-600 mb-1">5K+</div>
                <div className="text-sm text-gray-600">Active Users</div>
              </div>
            </div>
            <div className="card bg-gradient-to-br from-orange-50 to-yellow-50">
              <div className="card-body text-center">
                <Target className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <div className="text-2xl font-bold text-orange-600 mb-1">95%</div>
                <div className="text-sm text-gray-600">Accuracy Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-16">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your TOGAF Journey?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have successfully prepared for their 
            TOGAF certification using our platform.
          </p>
          {!isAuthenticated && (
            <Link
              to="/register"
              className="btn bg-white text-primary-600 hover:bg-gray-50 btn-lg"
            >
              Start Free Practice
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          )}
        </div>
      </section>
    </div>
  )
}

export default HomePage