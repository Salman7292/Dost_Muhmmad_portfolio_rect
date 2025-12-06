import React, { useState } from 'react';
import { Award, Calendar, DollarSign, Building, ExternalLink } from 'lucide-react';

interface Grant {
  id: string;
  title: string;
  fundingAgency: string;
  amount: string;
  duration: string;
  status: 'active' | 'completed' | 'pending';
  description: string;
  link?: string;
  startDate: string;
  endDate?: string;
}

const Awards = () => {
  const [grants] = useState<Grant[]>([
    {
      id: '1',
      title: 'Explainable AI for Medical Imaging',
      fundingAgency: 'Irish Research Council',
      amount: '€120,000',
      duration: '2024-2027',
      status: 'active',
      description: 'Research grant focusing on developing explainable AI techniques for medical image analysis and cancer detection.',
      link: '#',
      startDate: '2024-09-01',
      endDate: '2027-08-31',
    },
    {
      id: '2',
      title: 'CRT-AI PhD Scholarship',
      fundingAgency: 'Science Foundation Ireland',
      amount: '€96,000',
      duration: '2023-2027',
      status: 'active',
      description: 'Doctoral scholarship for research in Artificial Intelligence with focus on trustworthy and explainable systems.',
      link: '#',
      startDate: '2023-09-01',
      endDate: '2027-08-31',
    },
    {
      id: '3',
      title: 'ADAPT Research Fellowship',
      fundingAgency: 'ADAPT Centre',
      amount: '€85,000',
      duration: '2024-2025',
      status: 'active',
      description: 'Research fellowship for work on multimodal AI systems and knowledge graph integration.',
      startDate: '2024-01-01',
      endDate: '2025-12-31',
    },
    {
      id: '4',
      title: 'AI for Healthcare Innovation',
      fundingAgency: 'European Union Horizon Europe',
      amount: '€250,000',
      duration: '2022-2024',
      status: 'completed',
      description: 'Collaborative project developing AI tools for early disease detection and diagnosis.',
      link: '#',
      startDate: '2022-03-01',
      endDate: '2024-02-28',
    },
    {
      id: '5',
      title: 'Research Mobility Grant',
      fundingAgency: 'University of Galway',
      amount: '€15,000',
      duration: '2024',
      status: 'completed',
      description: 'Grant for international research collaboration and conference attendance.',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | 'pending'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGrants = grants.filter(grant => {
    if (filter !== 'all' && grant.status !== filter) return false;
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      return (
        grant.title.toLowerCase().includes(searchLower) ||
        grant.fundingAgency.toLowerCase().includes(searchLower) ||
        grant.description.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100';
      case 'completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const totalFunding = grants.reduce((sum, grant) => {
    const amount = parseFloat(grant.amount.replace(/[^0-9.-]+/g, ''));
    return sum + amount;
  }, 0);

  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-gray-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3 sm:mb-4 text-gray-900 dark:text-slate-200">
          Funding & Grants
        </h2>
        <p className="text-base sm:text-lg text-center mb-8 sm:mb-12 text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
          Research funding and grants supporting innovative AI research
        </p>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900/20 mr-4">
                <DollarSign className="text-primary-500" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Funding</p>
                <p className="text-2xl font-bold">€{totalFunding.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20 mr-4">
                <Award className="text-green-500" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Active Grants</p>
                <p className="text-2xl font-bold">
                  {grants.filter(g => g.status === 'active').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/20 mr-4">
                <Building className="text-blue-500" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Funding Agencies</p>
                <p className="text-2xl font-bold">
                  {[...new Set(grants.map(g => g.fundingAgency))].length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-300 dark:hover:bg-slate-600'
                }`}
              >
                All Grants
              </button>
              <button
                onClick={() => setFilter('active')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'active'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-300 dark:hover:bg-slate-600'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'completed'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-300 dark:hover:bg-slate-600'
                }`}
              >
                Completed
              </button>
            </div>

            <div className="w-full md:w-64">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search grants..."
                  className="w-full pl-4 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg 
                    focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                    bg-white dark:bg-slate-800 
                    text-gray-900 dark:text-slate-100 
                    placeholder-gray-500 dark:placeholder-slate-400"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Grants List */}
        <div className="space-y-6">
          {filteredGrants.map((grant) => (
            <div
              key={grant.id}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {grant.title}
                      </h3>
                      <div className="flex items-center gap-4 mb-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(grant.status)}`}>
                          {getStatusLabel(grant.status)}
                        </span>
                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                          <Building size={16} className="mr-1" />
                          {grant.fundingAgency}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary-500">{grant.amount}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{grant.duration}</div>
                    </div>
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    {grant.description}
                  </p>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-2" />
                      <span>Started: {new Date(grant.startDate).toLocaleDateString()}</span>
                    </div>
                    {grant.endDate && (
                      <div className="flex items-center">
                        <Calendar size={16} className="mr-2" />
                        <span>Ends: {new Date(grant.endDate).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </div>

                {grant.link && (
                  <div className="lg:flex lg:items-center">
                    <a
                      href={grant.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary-500 hover:text-primary-600 font-medium"
                    >
                      View Details
                      <ExternalLink size={16} className="ml-2" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredGrants.length === 0 && (
          <div className="text-center py-12">
            <Award size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No grants found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {searchTerm ? 'Try adjusting your search' : 'Check back soon for funding updates'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Awards;