import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container">
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg font-bold">T</span>
                </div>
                <div>
                  <span className="text-lg font-bold text-gray-900">TOGAF Mock Exam</span>
                </div>
              </div>
              <p className="mt-4 text-gray-600 max-w-md">
                The comprehensive platform for TOGAF certification preparation. 
                Practice with realistic mock exams and track your progress.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/exam/config" className="text-gray-600 hover:text-gray-900 transition-colors">
                    Take Exam
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="text-gray-600 hover:text-gray-900 transition-colors">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">
                Resources
              </h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <a 
                    href="https://www.opengroup.org/togaf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    TOGAF Standard
                  </a>
                </li>
                <li>
                  <a 
                    href="https://www.opengroup.org/certifications/togaf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Certification
                  </a>
                </li>
                <li>
                  <a 
                    href="https://www.opengroup.org" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    The Open Group
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-6 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © 2024 TOGAF Mock Exam Platform. Built for educational purposes.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <span className="text-sm text-gray-500">
                Made with React & Node.js
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer