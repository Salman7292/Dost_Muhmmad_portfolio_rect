 import { 
  BarChart3, 
  BookOpen, 
  Users, 
  TrendingUp, 
  Eye,
  Download,
  Calendar
} from 'lucide-react';
import { Card, CardBody, CardHeader } from '../ui/Card';

const Dashboard = () => {
  const stats = [
    { label: 'Total Publications', value: '16', icon: BookOpen, change: '+2', color: 'primary' },
    { label: 'Active Collaborators', value: '14', icon: Users, change: '+3', color: 'green' },
    { label: 'Total Citations', value: '500+', icon: TrendingUp, change: '+50', color: 'blue' },
    { label: 'Monthly Views', value: '1.2K', icon: Eye, change: '+12%', color: 'purple' },
  ];

  const recentPublications = [
    { title: 'Impact of class balancing techniques...', date: '2025-01-15', status: 'Published' },
    { title: 'More than just a heatmap: elevating XAI...', date: '2025-01-10', status: 'Published' },
    { title: 'High Cost, Low Trust? MSA-PNet Fixes Both...', date: '2025-01-05', status: 'Under Review' },
  ];

  const recentCollaborators = [
    { name: 'Malika Bendechache', institution: 'University of Galway', date: '2024-12-20' },
    { name: 'Khwaja Naveed', institution: 'University of Gothenburg', date: '2024-12-15' },
    { name: 'Dr. Iftikhar Ahmed', institution: 'University of Europe', date: '2024-12-10' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening with your portfolio.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} hover>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                  <p className="text-2xl font-bold mt-2">{stat.value}</p>
                  <p className={`text-xs mt-1 ${
                    stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`p-3 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/20`}>
                  <stat.icon className={`text-${stat.color}-600`} size={24} />
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Publications */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Recent Publications</h3>
              <button className="text-sm text-primary-500 hover:text-primary-600 flex items-center">
                <Download size={16} className="mr-1" />
                Export
              </button>
            </div>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {recentPublications.map((pub, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-slate-700/50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{pub.title}</p>
                    <div className="flex items-center mt-1 text-xs text-gray-500">
                      <Calendar size={12} className="mr-1" />
                      {pub.date}
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs ${
                    pub.status === 'Published' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {pub.status}
                  </span>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-center text-sm text-primary-500 hover:text-primary-600 py-2">
              View All Publications →
            </button>
          </CardBody>
        </Card>

        {/* Recent Collaborators */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Recent Collaborators</h3>
              <button className="text-sm text-primary-500 hover:text-primary-600">
                View All
              </button>
            </div>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {recentCollaborators.map((collab, index) => (
                <div key={index} className="flex items-center p-3 hover:bg-gray-50 dark:hover:bg-slate-700/50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-slate-700 flex items-center justify-center mr-3">
                    <Users size={20} className="text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{collab.name}</p>
                    <p className="text-xs text-gray-500">{collab.institution}</p>
                  </div>
                  <div className="text-xs text-gray-500">{collab.date}</div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-center text-sm text-primary-500 hover:text-primary-600 py-2">
              View All Collaborators →
            </button>
          </CardBody>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-4 hover:border-primary-500 transition-colors text-left">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/20 mr-3">
                <BookOpen size={20} className="text-primary-500" />
              </div>
              <div>
                <p className="font-medium">Add Publication</p>
                <p className="text-sm text-gray-500">New research paper</p>
              </div>
            </div>
          </button>
          
          <button className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-4 hover:border-primary-500 transition-colors text-left">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/20 mr-3">
                <Users size={20} className="text-green-500" />
              </div>
              <div>
                <p className="font-medium">Add Collaborator</p>
                <p className="text-sm text-gray-500">New research partner</p>
              </div>
            </div>
          </button>
          
          <button className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-4 hover:border-primary-500 transition-colors text-left">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/20 mr-3">
                <BarChart3 size={20} className="text-blue-500" />
              </div>
              <div>
                <p className="font-medium">View Analytics</p>
                <p className="text-sm text-gray-500">Traffic & engagement</p>
              </div>
            </div>
          </button>
          
          <button className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-4 hover:border-primary-500 transition-colors text-left">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/20 mr-3">
                <Eye size={20} className="text-purple-500" />
              </div>
              <div>
                <p className="font-medium">Preview Site</p>
                <p className="text-sm text-gray-500">View as visitor</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;