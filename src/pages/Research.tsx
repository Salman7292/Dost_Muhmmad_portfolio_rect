import { 
  Brain, 
  Network, 
  ChartLine, 
  Cpu, 
  Heart, 
  Shield,
  BookOpen
} from 'lucide-react';
import { Card, CardBody } from '../components/ui/Card';

const Research = () => {
  const researchFocus = [
    {
      title: 'Explainable AI (XAI)',
      icon: Brain,
      description: 'Developing transparent and interpretable AI systems that provide insights into their decision-making processes for clinical applications.',
    },
    {
      title: 'eXplainable Deep Learning',
      icon: Network,
      description: 'Creating methods to interpret and explain complex deep learning models for various medical and financial applications.',
    },
    {
      title: 'Evaluation Metrics for XAI',
      icon: ChartLine,
      description: 'Designing quantitative and qualitative metrics to assess the effectiveness and trustworthiness of XAI methods.',
    },
    {
      title: 'Multimodal AI Systems',
      icon: Cpu,
      description: 'Integrating multiple AI models and leveraging knowledge graphs for enhanced reasoning and explainability in complex systems.',
    },
    {
      title: 'Medical Imaging with AI',
      icon: Heart,
      description: 'Applying AI and XAI techniques to medical imaging for improved cancer detection, diagnosis and treatment planning.',
    },
    {
      title: 'Trustworthy AI',
      icon: Shield,
      description: 'Developing ethical, reliable, and human-centered AI systems that are safe for real-world clinical applications.',
    },
  ];

  // Comment out or remove unused variables
  // const projects = [
  //   {
  //     title: 'Stock Market Trends Prediction using Deep Learning & XAI',
  //     venue: 'Heliyon (Q1)',
  //     description: 'An explainable deep learning approach for stock market trend prediction with interpretable feature importance.',
  //     icon: ChartLine,
  //   },
  //   {
  //     title: 'Seismic Earthquake Prediction With In-Sample & Out-Sample Testing',
  //     venue: 'Applied Science (Q1)',
  //     description: 'A generalized deep learning approach for seismic activity prediction with rigorous testing methodologies.',
  //     icon: Network,
  //   },
  //   {
  //     title: 'Genito-Urinary Cancer Prediction using XAI Time-Series Methods',
  //     venue: 'IMVIP (Conference)',
  //     description: 'Improving diagnostic trust through explainable deep learning framework for genitourinary cancer prediction.',
  //     icon: Heart,
  //   },
  //   {
  //     title: 'Randomized Explainable ML Models for Medical Diagnosis',
  //     venue: 'IEEE JBHI (Q1)',
  //     description: 'Developing randomized explainable machine learning models for efficient and transparent medical diagnosis.',
  //     icon: Shield,
  //   },
  //   {
  //     title: 'BOOK CHAPTER — SpikeNet: Can AI Be Faster, Accurate & Explainable?',
  //     venue: 'Springer (2026)',
  //     description: 'Exploring the frontiers of fast, accurate, and explainable AI through novel SpikeNet architectures.',
  //     icon: BookOpen,
  //   },
  // ];

  // const journalsUnderReview = [
  //   { name: 'IEEE Transactions on Medical Imaging', impact: '10.6' },
  //   { name: 'IEEE Transactions on Service Computing', impact: '8.1' },
  //   { name: 'Information Fusion', impact: '17.5' },
  //   { name: 'ACM Computing Surveys', impact: '14.3' },
  //   { name: 'Scientific Reports (Nature)', impact: '4.6' },
  // ];

  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-gray-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3 sm:mb-4 text-gray-900 dark:text-slate-200">
          Research Focus
        </h2>
        <p className="text-base sm:text-lg text-center mb-8 sm:mb-12 text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
          Exploring the frontiers of Explainable AI and its applications
        </p>

        {/* Research Areas Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto mb-12 sm:mb-16">
          {researchFocus.map((area, index) => (
            <Card key={index} hover>
              <CardBody>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-500 flex items-center justify-center mb-3 sm:mb-4">
                  <area.icon size={24} />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-gray-900 dark:text-slate-200">
                  {area.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-slate-400">
                  {area.description}
                </p>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Research;