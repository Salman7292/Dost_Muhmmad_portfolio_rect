import { useState } from 'react';
import { Plus, Edit, Trash2, Search, Target } from 'lucide-react';
import { Table, TableHead, TableBody, TableRow, TableCell } from '../ui/Table';

const ResearchManager = () => {
  const [researchAreas, setResearchAreas] = useState([
    {
      id: '1',
      title: 'Explainable AI (XAI)',
      description: 'Developing transparent and interpretable AI systems for clinical applications.',
      icon: 'brain',
      projects: ['ALL Diagnosis Project', 'Medical XAI Framework'],
    },
    {
      id: '2',
      title: 'Medical Imaging with AI',
      description: 'Applying AI and XAI techniques to medical imaging for improved cancer detection.',
      icon: 'heart',
      projects: ['Cancer Detection AI', 'Medical Image Analysis'],
    },
  ]);

  const [_isFormOpen, setIsFormOpen] = useState(false);
  const [_selectedArea, setSelectedArea] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this research area?')) {
      setResearchAreas(researchAreas.filter(area => area.id !== id));
    }
  };

  const handleEdit = (area: any) => {
    setSelectedArea(area);
    setIsFormOpen(true);
  };

  const handleAdd = () => {
    setSelectedArea(null);
    setIsFormOpen(true);
  };

  const filteredAreas = researchAreas.filter(area =>
    area.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    area.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Research Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage research focus areas and projects</p>
        </div>
        <button onClick={handleAdd} className="btn-primary flex items-center">
          <Plus size={20} className="mr-2" />
          Add Research Area
        </button>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search research areas..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Research Areas Table */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell header>Title</TableCell>
              <TableCell header>Description</TableCell>
              <TableCell header>Projects</TableCell>
              <TableCell header>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAreas.map((area) => (
              <TableRow key={area.id} hover>
                <TableCell>
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-500 flex items-center justify-center mr-3">
                      <Target size={16} />
                    </div>
                    <div>
                      <p className="font-medium">{area.title}</p>
                      <p className="text-xs text-gray-500">{area.icon}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {area.description}
                  </p>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {area.projects.map((project, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-xs rounded"
                      >
                        {project}
                      </span>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(area)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(area.id)}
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
      {filteredAreas.length === 0 && (
        <div className="text-center py-12">
          <Target size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No research areas found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {searchTerm ? 'Try adjusting your search' : 'Add your first research area'}
          </p>
          <button onClick={handleAdd} className="btn-primary">
            <Plus size={20} className="mr-2" />
            Add Research Area
          </button>
        </div>
      )}
    </div>
  );
};

export default ResearchManager;