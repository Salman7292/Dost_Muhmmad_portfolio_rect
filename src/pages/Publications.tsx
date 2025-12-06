import { useState, useEffect } from 'react';
import { Calendar, ExternalLink, Search } from 'lucide-react';
import { Publication } from '../types';
import { publications } from '../data/publications';

const Publications = () => {
  const [filteredPublications, setFilteredPublications] = useState<Publication[]>([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Load data from the publications.ts file
  useEffect(() => {
    setFilteredPublications(publications);
  }, []);

  // Simplified filters - removed year and nature filters
  const filters = [
    { key: 'all', label: 'All Publications' },
    { key: 'q1', label: 'Journals' },
    { key: 'conference', label: 'Conferences' },
    { key: 'book', label: 'Book Chapters' },
  ];

  useEffect(() => {
    let filtered = publications;

    if (activeFilter !== 'all') {
      filtered = filtered.filter(p => p.badge === activeFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.journal.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.keywords && p.keywords.some(keyword =>
          keyword.toLowerCase().includes(searchTerm.toLowerCase())
        ))
      );
    }

    setFilteredPublications(filtered);
    setCurrentPage(1);
  }, [activeFilter, searchTerm]);

  const totalPages = Math.ceil(filteredPublications.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPublications = filteredPublications.slice(startIndex, endIndex);

  // Format citations display - FIXED: show 0 instead of —
  const formatCitations = (citations?: number) => {
    return citations !== undefined ? `${citations}` : '0';
  };

  // Format date for display - UPDATED: Show only "Month Year" format
  const formatDate = (pub: Publication) => {
    if (pub.createdAt) {
      return new Date(pub.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short'
      });
    }
    // If no createdAt, try to extract month from year or use just year
    if (pub.year) {
      // If year contains month info like "2024-06" or "June 2024"
      const yearStr = pub.year.toString();
      if (yearStr.includes('-')) {
        const [year, month] = yearStr.split('-');
        const date = new Date(parseInt(year), parseInt(month) - 1);
        return date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short'
        });
      }
      // If it's just a year like "2024"
      const date = new Date(parseInt(yearStr), 0); // January of that year
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short'
      });
    }
    return pub.year || 'N/A';
  };

  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3 sm:mb-4 text-gray-900 dark:text-slate-200">
          Publications
        </h2>
        <p className="text-base sm:text-lg text-center mb-8 sm:mb-12 text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
          16+ research contributions in top-tier journal and conferences
        </p>

        {/* Filters and Search Bar Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`
                px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors
                ${activeFilter === filter.key
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-300 dark:hover:bg-slate-600'
                  }
              `}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="w-full sm:w-auto">
            <div className="relative max-w-xs">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search publications..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-slate-700 rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                bg-white dark:bg-slate-800 
                text-gray-900 dark:text-slate-100 
                placeholder-gray-500 dark:placeholder-slate-400
                transition-colors duration-200
                min-w-[250px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Publications Table */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
          <div className="p-4 border-b border-gray-200 dark:border-slate-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-200">
                Research Publications
              </h3>
              <div className="text-sm text-gray-600 dark:text-slate-400 flex items-center gap-2">
                <span>Total: <span className="font-medium">{filteredPublications.length}</span></span>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-slate-700">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider min-w-[300px]">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">Journal/conference</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">Cited by</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                {currentPublications.map((pub) => (
                  <tr key={pub.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                    {/* Date Column - UPDATED: Now shows "Month Year" */}
                    <td className="px-4 py-4">
                      <div className="flex items-center text-sm font-medium text-gray-900 dark:text-slate-200 whitespace-nowrap">
                        {formatDate(pub)}
                      </div>
                    </td>

                    {/* Title Column with Link */}
                    <td className="px-4 py-4">
                      <div className="flex items-start">
                        {pub.link !== '#' ? (
                          <a
                            href={pub.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300 font-medium hover:underline flex items-start group"
                          >
                            {pub.title}
                            <ExternalLink size={14} className="ml-2 mt-1 flex-shrink-0 group-hover:text-primary-600" />
                          </a>
                        ) : (
                          <span className="text-gray-900 dark:text-slate-200 font-medium">{pub.title}</span>
                        )}
                      </div>
                    </td>

                    {/* Journal Column */}
                    <td className="px-4 py-4 text-sm text-gray-700 dark:text-slate-400">
                      {pub.journal}
                    </td>

                    {/* Cited By Column */}
                    <td className="px-4 py-4">
                      <div className="flex items-center text-sm">
                        <a
                          href={pub.link !== '#' ? pub.link : '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300 font-medium flex items-center"
                        >
                          {formatCitations(pub.citations)}
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-gray-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-600 dark:text-slate-400">
              Showing {currentPublications.length} of {filteredPublications.length} publications
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-300 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ←
              </button>
              <span className="text-sm text-gray-700 dark:text-slate-300">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-300 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredPublications.length === 0 && (
          <div className="text-center py-12">
            <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No publications found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {searchTerm ? 'Try adjusting your search' : 'Check back soon for new publications'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Publications;