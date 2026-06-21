import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-blue-600">Interview Prep</h1>
              </div>
              <div className="flex items-center space-x-4">
                <a href="#" className="text-gray-700 hover:text-gray-900">Dashboard</a>
                <a href="#" className="text-gray-700 hover:text-gray-900">Interviews</a>
                <a href="#" className="text-gray-700 hover:text-gray-900">Profile</a>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            {/* Add more routes here */}
          </Routes>
        </main>
      </div>
    </Router>
  )
}

function Dashboard() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="bg-white overflow-hidden shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Start Interview</h3>
        <p className="text-gray-600 mb-4">Practice with AI-generated interview questions</p>
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Begin Interview
        </button>
      </div>

      <div className="bg-white overflow-hidden shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">My Performance</h3>
        <p className="text-gray-600 mb-4">Track your progress and improvements</p>
        <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
          View Analytics
        </button>
      </div>

      <div className="bg-white overflow-hidden shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Practice History</h3>
        <p className="text-gray-600 mb-4">Review past interviews and feedback</p>
        <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">
          View History
        </button>
      </div>
    </div>
  )
}

export default App
