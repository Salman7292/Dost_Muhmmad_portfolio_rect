import { useState } from 'react';
import { Plus, Edit, Trash2, Search, Building, ExternalLink } from 'lucide-react';
import { Table, TableHead, TableBody, TableRow, TableCell } from '../ui/Table';

const InstitutionManager = () => {
  const [institutions, setInstitutions] = useState([
    {
      id: '1',
      name: 'University of Galway',
      logo: '/images/institutions/Galway Round.png',
      description: 'Primary research affiliation',
      website: 'https://www.universityofgalway.ie',
      type: 'university',
    },
    {
      id: '2',
      name: 'ADAPT Centre',
      logo: '/images/institutions/adapt-logo-4.png',
      description: 'SFI Research Centre',
      website: 'https://www.adaptcentre.ie',
      type: 'research-center',
    },
  ]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedInstitution, setSelectedInstitution] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this institution?')) {
      setInstitutions(institutions.filter(inst => inst.id !== id));
    }
  };

  const handleEdit = (institution: any) => {
    setSelectedInstitution(institution);
    setIsFormOpen(true);
  };

  const handleAdd = () => {
    setSelectedInstitution(null);
    setIsFormOpen(true);
  };

  const filteredInstitutions = institutions.filter(inst =>
    inst.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inst.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'university':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100';
      case 'research-center':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Institution Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage affiliated institutions and organizations</p>
        </div>
        <button onClick={handleAdd} className="btn-primary flex items-center">
          <Plus size={20} className="mr-2" />
          Add Institution
        </button>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search institutions..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Institutions Table */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell header>Institution</TableCell>
              <TableCell header>Description</TableCell>
              <TableCell header>Type</TableCell>
              <TableCell header>Website</TableCell>
              <TableCell header>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredInstitutions.map((inst) => (
              <TableRow key={inst.id} hover>
                <TableCell>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-slate-700 flex items-center justify-center mr-3">
                      {inst.logo ? (
                        <img
                          src={inst.logo}
                          alt={inst.name}
                          className="w-8 h-8 object-contain"
                        />
                      ) : (
                        <Building size={20} className="text-gray-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{inst.name}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {inst.description}
                  </p>
                </TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded text-xs ${getTypeColor(inst.type)}`}>
                    {inst.type}
                  </span>
                </TableCell>
                <TableCell>
                  {inst.website ? (
                    <a
                      href={inst.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline flex items-center"
                    >
                      <ExternalLink size={14} className="mr-1" />
                      Visit
                    </a>
                  ) : (
                    <span className="text-sm text-gray-500">—</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(inst)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(inst.id)}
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
      {filteredInstitutions.length === 0 && (
        <div className="text-center py-12">
          <Building size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No institutions found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {searchTerm ? 'Try adjusting your search' : 'Add your first institution'}
          </p>
          <button onClick={handleAdd} className="btn-primary">
            <Plus size={20} className="mr-2" />
            Add Institution
          </button>
        </div>
      )}
    </div>
  );
};

export default InstitutionManager;