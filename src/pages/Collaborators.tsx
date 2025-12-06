import { Card, CardBody } from '../components/ui/Card';
import { useState, useRef, useEffect } from 'react';

const Collaborators = () => {
  const collaborators = [
    {
      name: 'Malika Bendechache',
      institution: 'University of Galway, Ireland',
      profile: 'https://www.universityofgalway.ie/our-research/people/malikabendechache/',
      role: 'Research Lead - Distributed Systems',
      image: 'https://raw.githubusercontent.com/Salman7292/Dost_Muhmmad_portfolio/refs/heads/main/malika.png',
      email: 'malika.bendechache@universityofgalway.ie',
    },
    {
      name: 'Khwaja Naveed',
      institution: 'University of Gothenburg, Sweden',
      profile: 'https://www.gu.se/en/about/find-staff/khwajanaveed',
      role: 'Machine Learning Researcher',
      image: 'https://raw.githubusercontent.com/Salman7292/Dost_Muhmmad_portfolio/refs/heads/main/naveed.jpeg',
      email: 'khwaja.naveed@gu.se',
    },
    {
      name: 'Dr. Iftikhar Ahmed',
      institution: 'University of Europe, Germany',
      profile: 'https://www.ue-germany.com/en/faculty/dr-iftikhar-ahmed',
      role: 'Cybersecurity & AI Expert',
      image: 'https://raw.githubusercontent.com/Salman7292/Dost_Muhmmad_portfolio/refs/heads/main/ifthkhar.png',
      email: 'iftikhar.ahmed@ue-germany.de',
    }
  ];

  const institutions = [
    {
      name: 'University of Galway',
      logo: 'https://raw.githubusercontent.com/Salman7292/Dost_Muhmmad_portfolio/refs/heads/main/Galway%20Round.png',
      description: 'Primary Affiliation',
      url: 'https://www.universityofgalway.ie'
    },
    {
      name: 'ADAPT Centre',
      logo: 'https://raw.githubusercontent.com/Salman7292/Dost_Muhmmad_portfolio/refs/heads/main/adapt-logo-4.png',
      description: 'Research Partner',
      url: 'https://www.adaptcentre.ie'
    },
    {
      name: 'CRT-AI',
      logo: 'https://raw.githubusercontent.com/Salman7292/Dost_Muhmmad_portfolio/refs/heads/main/crtai_logo.jpeg',
      description: 'AI Research Training',
      url: 'https://crt-ai.ie'
    },
    {
      name: 'University of Engineering & Technology, Peshawar',
      logo: 'https://raw.githubusercontent.com/Salman7292/Dost_Muhmmad_portfolio/refs/heads/main/UET.png',
      description: 'Engineering Institutions',
      url: 'https://www.uetpeshawar.edu.pk'
    },
    {
      name: 'Massachusetts Institute of Technology',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg',
      description: 'Research Collaboration',
      url: 'https://www.mit.edu'
    },
    {
      name: 'Stanford University',
      logo: 'https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png',
      description: 'Academic Partner',
      url: 'https://www.stanford.edu'
    },
    {
      name: 'University of Oxford',
      logo: 'data:image/jpeg;base64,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',
      description: 'Research Partnership',
      url: 'https://www.ox.ac.uk'
    },
    {
      name: 'University of Washington',
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/58/University_of_Washington_seal.svg/800px-University_of_Washington_seal.svg.png',
      description: 'US Partnership',
      url: 'https://www.washington.edu'
    },
  ];

  const allCollaborators = [
    { 
      id: 1, 
      name: 'Malika Bendechache', 
      institution: 'University of Galway, Ireland', 
      profile: 'https://www.universityofgalway.ie/our-research/people/malikabendechache/',
      position: 'Research Lead - Distributed Systems'
    },
    { 
      id: 2, 
      name: 'Khwaja Naveed', 
      institution: 'University of Gothenburg, Sweden', 
      profile: 'https://www.gu.se/en/about/find-staff/khwajanaveed',
      position: 'Machine Learning Researcher'
    },
    { 
      id: 3, 
      name: 'Dr. Iftikhar Ahmed', 
      institution: 'University of Europe, Germany', 
      profile: 'https://www.ue-germany.com/en/faculty/dr-iftikhar-ahmed',
      position: 'Cybersecurity & AI Expert'
    },
    { 
      id: 4, 
      name: 'Dr. Sarah Johnson', 
      institution: 'MIT, USA', 
      profile: 'https://www.mit.edu/~sarahj',
      position: 'Professor of Computer Science'
    },
    { 
      id: 5, 
      name: 'Prof. Chen Wei', 
      institution: 'Tsinghua University, China', 
      profile: 'https://www.tsinghua.edu.cn/en/faculty/chenwei',
      position: 'AI Research Professor'
    },
    { 
      id: 6, 
      name: 'Dr. Elena Rodriguez', 
      institution: 'Polytechnic University of Madrid, Spain', 
      profile: 'https://www.upm.es/investigacion/elena-rodriguez',
      position: 'Senior Researcher'
    },
    { 
      id: 7, 
      name: 'Prof. Michael Schmidt', 
      institution: 'University of Vienna, Austria', 
      profile: 'https://www.univie.ac.at/en/faculty/schmidt',
      position: 'Head of AI Department'
    },
    { 
      id: 8, 
      name: 'Dr. Aisha Mohammed', 
      institution: 'University of Cape Town, South Africa', 
      profile: 'https://www.uct.ac.za/staff/aisha-mohammed',
      position: 'Associate Professor'
    },
    { 
      id: 9, 
      name: 'Prof. Kenji Tanaka', 
      institution: 'University of Tokyo, Japan', 
      profile: 'https://www.u-tokyo.ac.jp/en/faculty/tanaka',
      position: 'Research Director'
    },
    { 
      id: 10, 
      name: 'Dr. Maria Silva', 
      institution: 'University of Lisbon, Portugal', 
      profile: 'https://www.ulisboa.pt/en/person/maria-silva',
      position: 'Senior Lecturer'
    },
    { 
      id: 11, 
      name: 'Prof. Alexei Petrov', 
      institution: 'Moscow State University, Russia', 
      profile: 'https://www.msu.ru/en/staff/petrov',
      position: 'Professor Emeritus'
    },
    { 
      id: 12, 
      name: 'Dr. Fatima Al-Mansoori', 
      institution: 'Qatar University, Qatar', 
      profile: 'https://www.qu.edu.qa/faculty/fatima-almansoori',
      position: 'Assistant Professor'
    },
  ];

  const [showScrollTop, setShowScrollTop] = useState(false);
  const tableContainerRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    if (tableContainerRef.current) {
      tableContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (tableContainerRef.current) {
        setShowScrollTop(tableContainerRef.current.scrollTop > 100);
      }
    };

    const tableContainer = tableContainerRef.current;
    if (tableContainer) {
      tableContainer.addEventListener('scroll', handleScroll);
      return () => tableContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-gray-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3 sm:mb-4 text-gray-900 dark:text-slate-200">
          Research Collaborators
        </h2>
        <p className="text-base sm:text-lg text-center mb-8 sm:mb-12 text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
          Academic and industry partners in cutting-edge AI research
        </p>

        {/* Key Collaborators */}
        <div className="max-w-6xl mx-auto mb-8 sm:mb-12">
          <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-900 dark:text-slate-200">
            Key Collaborators
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {collaborators.map((collab, index) => (
              <Card key={index} hover>
                <CardBody>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 flex items-center justify-center mr-3 sm:mr-4 overflow-hidden">
                      <img
                        src={collab.image}
                        alt={collab.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-base sm:text-lg text-gray-900 dark:text-slate-200">
                        {collab.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-400">
                        {collab.institution}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-400 mb-4">
                    {collab.role}
                  </p>
                  <div className="flex items-center justify-between">
                    <a
                      href={collab.profile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      View Profile
                    </a>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>

        {/* All Collaborators Table */}
        <div className="max-w-6xl mx-auto mb-8 sm:mb-12">
          <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-900 dark:text-slate-200">
            All Collaborators
          </h3>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-slate-700">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-200">
                  Collaborator Details
                </h3>
                <div className="text-sm text-gray-600 dark:text-slate-400">
                  {allCollaborators.length} collaborators
                </div>
              </div>
            </div>

            {/* Table Container with Vertical and Horizontal Scroll */}
            <div 
              ref={tableContainerRef}
              className="overflow-auto max-h-[400px] relative custom-scrollbar"
            >
              <div className="min-w-full">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-slate-700 sticky top-0 z-20">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider w-8 sticky left-0 bg-gray-50 dark:bg-slate-700 z-30">#</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider w-32 sticky left-[34px] bg-gray-50 dark:bg-slate-700 z-30">Name</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider w-32 bg-gray-50 dark:bg-slate-700">Position/Role</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider w-40 bg-gray-50 dark:bg-slate-700">University / Organization</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider w-32 bg-gray-50 dark:bg-slate-700">Profile / ORCID / URL</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                    {allCollaborators.map((collab) => (
                      <tr key={collab.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                        <td className="px-4 py-3 text-gray-700 dark:text-slate-400 sticky left-0 bg-white dark:bg-slate-800 z-10">{collab.id}</td>
                        <td className="px-4 py-3 font-medium text-gray-900 dark:text-slate-200 sticky left-[34px] bg-white dark:bg-slate-800 z-10">
                          {collab.name}
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-slate-400">
                          {collab.position || 'N/A'}
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-slate-400">
                          {collab.institution}
                        </td>
                        <td className="px-4 py-3">
                          <a
                            href={collab.profile}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                          >
                            View Profile
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Scroll to Top Button */}
              {showScrollTop && (
                <button
                  onClick={scrollToTop}
                  className="sticky bottom-4 left-1/2 transform -translate-x-1/2 bg-primary-500 text-white p-2 rounded-full shadow-lg hover:bg-primary-600 transition-colors z-40"
                  aria-label="Scroll to top"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Table info */}
          <div className="mt-3 text-sm text-gray-600 dark:text-slate-400 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Scroll vertically and horizontally to view all data</span>
            </div>
            <div className="text-xs">
              First 2 columns are fixed for easy reference
            </div>
          </div>
        </div>

        {/* Institutions Section */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-900 dark:text-slate-200">
            Collaborating Institutions
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4">
            {institutions.map((inst, index) => (
              <a
                key={index}
                href={inst.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <Card hover className="h-full">
                  <CardBody className="p-3 sm:p-4 text-center h-full flex flex-col items-center justify-center">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mb-2 sm:mb-3">
                      <img
                        src={inst.logo}
                        alt={`${inst.name} Logo`}
                        className="w-auto h-auto max-w-full max-h-full object-contain rounded-md"
                        loading="lazy"
                      />
                    </div>
                    
                    <div className="relative group/institution w-full">
                      <h4 className="text-xs sm:text-sm font-medium text-gray-900 dark:text-slate-200 truncate group-hover:text-primary-500 transition-colors">
                        {inst.name}
                      </h4>
                      
                      {inst.name.length > 20 && (
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 dark:bg-slate-800 text-white text-xs rounded opacity-0 group-hover/institution:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10 pointer-events-none">
                          {inst.name}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900 dark:border-t-slate-800"></div>
                        </div>
                      )}
                    </div>
                    
                    <p className="hidden sm:block text-xs text-gray-600 dark:text-slate-400 mt-1 sm:mt-2 truncate w-full">
                      {inst.description}
                    </p>
                  </CardBody>
                </Card>
              </a>
            ))}
          </div>
          
          <div className="sm:hidden mt-4 text-center">
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Tap on any institution logo to visit their website
            </p>
          </div>
        </div>
      </div>

      {/* Custom scrollbar styles - THINNER with better dark/light themes */}
      <style>{`
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 #f1f5f9;
        }
        
        /* Webkit browsers (Chrome, Safari, Edge) */
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;  /* Thinner vertical scrollbar */
          height: 6px; /* Thinner horizontal scrollbar */
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 3px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        
        .custom-scrollbar::-webkit-scrollbar-corner {
          background: #f1f5f9;
        }
        
        /* Dark Theme */
        .dark .custom-scrollbar {
          scrollbar-color: #4b5563 #1f2937;
        }
        
        .dark .custom-scrollbar::-webkit-scrollbar-track {
          background: #1f2937;
          border-radius: 3px;
        }
        
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #4b5563;
          border-radius: 3px;
        }
        
        .dark .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6b7280;
        }
        
        .dark .custom-scrollbar::-webkit-scrollbar-corner {
          background: #1f2937;
        }
        
        /* Firefox specific - already covered by scrollbar-color above */
      `}</style>
    </div>
  );
};

export default Collaborators;