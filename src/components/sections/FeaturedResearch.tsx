import { Link } from 'react-router-dom';
import { Calendar, FileText, ArrowRight } from 'lucide-react';
import { Card, CardBody } from '../ui/Card';

const FeaturedResearch = () => {
  const featuredPublications = [
    {
      title: 'ALL Diagnosis: Can Efficiency & Transparency Coexist?',
      venue: 'Scientific Reports (Nature, Q1)',
      description: 'Explainable deep learning approach for Acute Lymphoblastic Leukemia diagnosis with improved interpretability for clinical applications.',
      year: '2025',
      citations: '25+',
      badge: 'nature',
    },
    {
      title: 'Explainable Deep Learning in Oncology',
      venue: 'ECAI 2024 (A)',
      description: 'EfficientNet-B7 with XAI techniques for ALL diagnosis, focusing on transparency and clinical interpretability.',
      year: '2024',
      citations: '15+',
      badge: 'conference',
    },
  ];

  return (
    <div className="py-12 sm:py-16 bg-gray-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3 sm:mb-4 text-gray-900 dark:text-slate-200">
          Featured Research
        </h2>
        <p className="text-base sm:text-lg text-center mb-8 sm:mb-12 text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
          Highlighted publications in top-tier journal and conferences
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {featuredPublications.map((pub, index) => (
            <Card key={index} hover>
              <CardBody>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-slate-200 mb-2 sm:mb-0">
                    {pub.title}
                  </h3>
                  <span className={`
                    text-xs font-medium px-2 py-0.5 rounded self-start mt-2 sm:mt-0
                    ${pub.badge === 'nature' 
                      ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' 
                      : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }
                  `}>
                    {pub.venue}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-gray-600 dark:text-slate-400 mb-3 sm:mb-4">
                  {pub.description}
                </p>
                <div className="flex items-center text-gray-500 dark:text-slate-500 text-xs sm:text-sm">
                  <Calendar size={14} className="mr-2" />
                  <span>{pub.year}</span>
                  <FileText size={14} className="ml-4 mr-2" />
                  <span>Citations: {pub.citations}</span>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <Link
            to="/publications"
            className="inline-flex items-center text-primary-500 hover:text-primary-600 font-medium text-sm sm:text-base"
          >
            View All 16+ Publications
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeaturedResearch;