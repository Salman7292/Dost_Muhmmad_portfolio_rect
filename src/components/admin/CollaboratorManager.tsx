import { useState } from 'react';
import { Plus, Edit, Trash2, Search, UserPlus } from 'lucide-react';
import { Collaborator } from '../../types';
import { Table, TableHead, TableBody, TableRow, TableCell } from '../ui/Table';

const CollaboratorManager = () => {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedCollaborator, setSelectedCollaborator] = useState<Collaborator | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this collaborator?')) {
      // Delete logic here
      console.log('Delete collaborator:', id);
    }
  };

  const handleEdit = (collaborator: Collaborator) => {
    setSelectedCollaborator(collaborator);
    setIsFormOpen(true);
  };

  const handleAdd = () => {
    setSelectedCollaborator(null);
    setIsFormOpen(true);
  };

  const filteredCollaborators = collaborators.filter(collab =>
    collab.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    collab.institution?.toLowerCase().includes(searchTerm.toLowerCase()) || // Use optional chaining
    collab.role?.toLowerCase().includes(searchTerm.toLowerCase()) // Use optional chaining
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Collaborator Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage research collaborators and partners</p>
        </div>
        <button onClick={handleAdd} className="btn-primary flex items-center">
          <UserPlus size={20} className="mr-2" />
          Add Collaborator
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search collaborators..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <select className="border border-gray-300 dark:border-slate-600 rounded-lg px-4 py-2 bg-white dark:bg-slate-700">
            <option>All Institutions</option>
            <option>University of Galway</option>
            <option>ADAPT Centre</option>
            <option>CRT-AI</option>
          </select>
        </div>
      </div>

      {/* Collaborators Table */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell header>Name</TableCell>
              <TableCell header>Institution</TableCell>
              <TableCell header>Role</TableCell>
              <TableCell header>Profile</TableCell>
              <TableCell header>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCollaborators.map((collab) => (
              <TableRow key={collab.id} hover>
                <TableCell>
                  <div className="flex items-center">
                    {collab.image ? (
                      <img
                        src={collab.image}
                        alt={collab.name}
                        className="w-8 h-8 rounded-full mr-3"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-slate-700 flex items-center justify-center mr-3">
                        <UserPlus size={16} className="text-gray-500" />
                      </div>
                    )}
                    <div>
                      <p className="font-medium">{collab.name}</p>
                      {collab.role && (
                        <p className="text-xs text-gray-500">{collab.role}</p>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{collab.institution || '—'}</TableCell> {/* Handle undefined */}
                <TableCell>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {collab.role || 'Research Collaborator'}
                  </span>
                </TableCell>
                <TableCell>
                  {collab.profile ? (
                    <a
                      href={collab.profile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      View Profile
                    </a>
                  ) : (
                    <span className="text-sm text-gray-500">—</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(collab)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(collab.id)}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Empty State */}
      {filteredCollaborators.length === 0 && (
        <div className="text-center py-12">
          <UserPlus size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No collaborators found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {searchTerm ? 'Try adjusting your search' : 'Get started by adding your first collaborator'}
          </p>
          <button onClick={handleAdd} className="btn-primary">
            <Plus size={20} className="mr-2" />
            Add Collaborator
          </button>
        </div>
      )}

      {/* Collaborator Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">
                  {selectedCollaborator ? 'Edit Collaborator' : 'Add Collaborator'}
                </h2>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                >
                  ×
                </button>
              </div>
              
              {/* Form would go here */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input type="text" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Institution</label>
                  <input type="text" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Profile URL</label>
                  <input type="url" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Role</label>
                  <input type="text" className="input-field" />
                </div>
                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    onClick={() => setIsFormOpen(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button className="btn-primary">
                    {selectedCollaborator ? 'Update' : 'Add'} Collaborator
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollaboratorManager;