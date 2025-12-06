import { useState } from 'react';
import { X, Save } from 'lucide-react';
import { Publication, PublicationFormData } from '../../types/publication';

interface PublicationFormProps {
  publication?: Publication | null;
  onClose: () => void;
  onSubmit: (data: PublicationFormData) => void;
}

const PublicationForm = ({ publication, onClose, onSubmit }: PublicationFormProps) => {
  const [formData, setFormData] = useState<PublicationFormData>({
    year: publication?.year || new Date().getFullYear().toString(),
    title: publication?.title || '',
    journal: publication?.journal || '',
    type: publication?.type || 'Journal Article',
    link: publication?.link || '',
    badge: publication?.badge || 'q1',
    doi: publication?.doi || '',
    citations: publication?.citations || 0,
    abstract: publication?.abstract || '',
    authors: publication?.authors || [],
    keywords: publication?.keywords || [],
    volume: publication?.volume || '',
    issue: publication?.issue || '',
    pages: publication?.pages || '',
    status: publication?.status || 'published',
  });

  const publicationTypes = [
    'Journal Article',
    'Conference Paper',
    'Book Chapter',
    'Book',
    'Preprint',
    'Technical Report'
  ];

  const publicationBadges = [
    { value: 'q1', label: 'Q1 Journal' },
    { value: 'nature', label: 'Nature' },
    { value: 'conference', label: 'Conference' },
    { value: 'book', label: 'Book' },
    { value: 'preprint', label: 'Preprint' },
    { value: 'report', label: 'Report' }
  ];

  const publicationStatuses = [
    'published',
    'under-review',
    'accepted',
    'in-press',
    'preprint'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: keyof PublicationFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (field: 'authors' | 'keywords', value: string) => {
    const items = value.split(',').map(item => item.trim()).filter(item => item);
    setFormData(prev => ({ ...prev, [field]: items }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Year *</label>
          <input
            type="text"
            value={formData.year}
            onChange={(e) => handleChange('year', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Type *</label>
          <select
            value={formData.type}
            onChange={(e) => handleChange('type', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
            required
          >
            {publicationTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Title *</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Journal/Conference *</label>
        <input
          type="text"
          value={formData.journal}
          onChange={(e) => handleChange('journal', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Badge</label>
          <select
            value={formData.badge}
            onChange={(e) => handleChange('badge', e.target.value as any)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
          >
            {publicationBadges.map(badge => (
              <option key={badge.value} value={badge.value}>{badge.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select
            value={formData.status}
            onChange={(e) => handleChange('status', e.target.value as any)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
          >
            {publicationStatuses.map(status => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Link/URL *</label>
          <input
            type="url"
            value={formData.link}
            onChange={(e) => handleChange('link', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">DOI</label>
          <input
            type="text"
            value={formData.doi || ''}
            onChange={(e) => handleChange('doi', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
            placeholder="e.g., 10.1007/s11334-025-00623-3"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Citations</label>
          <input
            type="number"
            value={formData.citations || 0}
            onChange={(e) => handleChange('citations', parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
            min="0"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Volume/Issue/Pages</label>
          <input
            type="text"
            value={formData.volume || ''}
            onChange={(e) => handleChange('volume', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
            placeholder="Vol. 10, Issue 2, pp. 123-145"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Authors</label>
        <input
          type="text"
          value={formData.authors?.join(', ') || ''}
          onChange={(e) => handleArrayChange('authors', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
          placeholder="John Doe, Jane Smith, ..."
        />
        <p className="text-xs text-gray-500 mt-1">Separate authors with commas</p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Keywords</label>
        <input
          type="text"
          value={formData.keywords?.join(', ') || ''}
          onChange={(e) => handleArrayChange('keywords', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
          placeholder="AI, Machine Learning, XAI, ..."
        />
        <p className="text-xs text-gray-500 mt-1">Separate keywords with commas</p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Abstract</label>
        <textarea
          value={formData.abstract || ''}
          onChange={(e) => handleChange('abstract', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-slate-700"
          rows={4}
          placeholder="Enter publication abstract..."
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-slate-700">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors flex items-center"
        >
          <Save size={16} className="mr-2" />
          {publication ? 'Update Publication' : 'Add Publication'}
        </button>
      </div>
    </form>
  );
};

export default PublicationForm;