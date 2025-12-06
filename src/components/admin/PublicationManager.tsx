import { useState } from 'react';
import { Plus, Edit, Trash2, Search, Download, Upload } from 'lucide-react';
import { Publication } from '../../types';
import PublicationForm from './PublicationForm';

const PublicationManager = () => {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this publication?')) {
      // Delete logic here
      console.log('Delete publication:', id);
    }
  };

  const handleEdit = (publication: Publication) => {
    setSelectedPublication(publication);
    setIsFormOpen(true);
  };

  const handleAdd = () => {
    setSelectedPublication(null);
    setIsFormOpen(true);
  };

  const filteredPublications = publications.filter(pub =>
    pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pub.journal.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Publication Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage research publications</p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-secondary flex items-center">
            <Download size={20} className="mr-2" />
            Export
          </button>
          <button className="btn-secondary flex items-center">
            <Upload size={20} className="mr-2" />
            Import
          </button>
          <button onClick={handleAdd} className="btn-primary flex items-center">
            <Plus size={20} className="mr-2" />
            Add Publication
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search publications..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <select className="border border-gray-300 dark:border-slate-600 rounded-lg px-4 py-2 bg-white dark:bg-slate-700">
            <option>All Years</option>
            <option>2026</option>
            <option>2025</option>
            <option>2024</option>
          </select>
          <select className="border border-gray-300 dark:border-slate-600 rounded-lg px-4 py-2 bg-white dark:bg-slate-700">
            <option>All Types</option>
            <option>Q1 Journal</option>
            <option>Nature</option>
            <option>Conference</option>
            <option>Book Chapter</option>
          </select>
        </div>
      </div>

      {/* Publications Table */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-slate-700">
            <tr>
              <th className="px-6 py-3 text-left">Year</th>
              <th className="px-6 py-3 text-left">Title</th>
              <th className="px-6 py-3 text-left">Journal</th>
              <th className="px-6 py-3 text-left">Type</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
            {filteredPublications.map((pub) => (
              <tr key={pub.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                <td className="px-6 py-4">{pub.year}</td>
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium">{pub.title}</p>
                    {pub.doi && (
                      <p className="text-sm text-gray-500 dark:text-gray-400">DOI: {pub.doi}</p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">{pub.journal}</td>
                <td className="px-6 py-4">
                  <span className={`journal-badge ${pub.badge}`}>
                    {pub.badge === 'nature' ? 'Nature' : 
                     pub.badge === 'q1' ? 'Q1' : 
                     pub.badge === 'conference' ? 'Conference' : 'Book'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(pub)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(pub.id)}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex justify-between items-center">
        <p className="text-gray-600 dark:text-gray-400">
          Showing {filteredPublications.length} of {publications.length} publications
        </p>
        <div className="flex space-x-2">
          <button className="btn-secondary">Previous</button>
          <button className="btn-primary">1</button>
          <button className="btn-secondary">2</button>
          <button className="btn-secondary">Next</button>
        </div>
      </div>

      {/* Publication Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">
                  {selectedPublication ? 'Edit Publication' : 'Add Publication'}
                </h2>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                >
                  ×
                </button>
              </div>
              <PublicationForm
                publication={selectedPublication as any} // Temporary type assertion
                onClose={() => setIsFormOpen(false)}
                onSubmit={(data) => {
                  // Handle form submission
                  console.log(data);
                  setIsFormOpen(false);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PublicationManager;