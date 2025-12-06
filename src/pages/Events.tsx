import { useState } from 'react';
import { Calendar, MapPin, Users, Image as ImageIcon, X } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  type: 'conference' | 'workshop' | 'seminar' | 'award' | 'other';
  description: string;
  images: string[];
  participants?: number;
  role?: string;
}

const Events = () => {
  const [events] = useState<Event[]>([
    {
      id: '1',
      title: 'UK Conference on Medical Image Understanding and Analysis',
      date: '2024-07-24',
      location: 'Leeds, UK',
      type: 'conference',
      description: 'Presented paper "Can AI Be Faster, Accurate, and Explainable? SpikeNet Makes It Happen" at the 29th UK Conference on Medical Image Understanding and Analysis',
      images: ['https://media.licdn.com/dms/image/v2/D4E22AQFk5ebmWjYOdw/feedshare-shrink_1280/B4EZgX4UOZHIAk-/0/1752747317380?e=1766016000&v=beta&t=3fl9SfOHCneNvd6Nnnj5M-ASPpC0HPgSXqiJI7IMpmo', 'https://media.licdn.com/dms/image/v2/D4E22AQF4QVpSIvYNWA/feedshare-shrink_1280/B4EZgX4UL.GcAo-/0/1752747310736?e=1766016000&v=beta&t=egXb3jZV-SVfMaYrD1dcjjxAZTTwrbFb2My90ozdVjM','https://media.licdn.com/dms/image/v2/D4E22AQGfE1cKyai1jg/feedshare-shrink_1280/B4EZgX4UMqGYAs-/0/1752747320119?e=1766016000&v=beta&t=qCj1y5_wqSuuzLgKET43JnB37Oy-8rCIcxXqRQaaeow'],
      role: 'Presenter',
    },
    {
      id: '2',
      title: 'AtlanTec Festival 2025',
      date: '2025-05-20',
      location: 'University of Galway, Ireland',
      type: 'conference',
      description: 'Tech, talks, and top-tier ideas at AtlanTec Festival 2025. An inspiring day filled with innovation, learning, and future-shaping conversations.',
      images: ['https://media.licdn.com/dms/image/v2/D4E22AQHRjILDuZbbxQ/feedshare-shrink_1280/B4EZcczTeoH0Ak-/0/1748534902518?e=1766016000&v=beta&t=2cHXuGaaEgNod0V-kFXegp_a1RwTV5_2lGP551OLZOg', 'https://media.licdn.com/dms/image/v2/D4E22AQFYHrLAahHqCw/feedshare-shrink_1280/B4EZcczTfzHYB8-/0/1748534902914?e=1766016000&v=beta&t=it2efHCibqavZz63G-FASMhzoVYoE9tBGp0fnSqLEU8','https://media.licdn.com/dms/image/v2/D4E22AQED6N5KSUSI2w/feedshare-shrink_1280/B4EZcczTeoHIAs-/0/1748534903436?e=1766016000&v=beta&t=kl9wnYkXlmqOB_5Ijgj1SVuNEZAJU43AiLFqhmKLJnk'],
      role: 'Attendee',
    },
    {
      id: '3',
      title: 'European Conference on Artificial Intelligence (ECAI 2024)',
      date: '2024-10-19',
      location: 'Santiago de Compostela, Spain',
      type: 'conference',
      description: 'Presented research on Explainable Deep Learning for Leukaemia (ALL) at EXPLIMED in the 28th European Conference on Artificial Intelligence',
      images: ['https://media.licdn.com/dms/image/v2/D4E22AQFV9UNpI5mSRQ/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1729775583214?e=1766016000&v=beta&t=pQ4Ew3EGk4GJEYKaXJOwK41P8HUEcv42Qd6KCwGs4o4', 'https://media.licdn.com/dms/image/v2/D4E22AQEQ4nbQNBd1Dw/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1729775584369?e=1766016000&v=beta&t=XjyJIBjN7jHpygTQKuGAx9avJExZc3abJSEeDMcH11o', 'https://media.licdn.com/dms/image/v2/D4E22AQF5W2TuSIHcMQ/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1729775584088?e=1766016000&v=beta&t=qHO58BJHyjwQN3x7LUgbJOsmP_1ESjM9xV84rIlJjYs','https://media.licdn.com/dms/image/v2/D4E22AQHimZZ5ZYnm1g/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1729775585534?e=1766016000&v=beta&t=6oWqNPEuQF5W9oVtLtp8VsQdqpjlw1-qo7cZAE5bO-c'],
      participants: 1500,
      role: 'Presenter',
    },
    {
      id: '4',
      title: 'Irish Machine Vision and Image Processing (IMVIP) Conference',
      date: '2024-09-15',
      location: 'University of Galway, Ireland',
      type: 'workshop',
      description: 'Organised and hosted workshop "Exploring Machine Learning and Explainable AI for Medical Data Analysis". Presented research paper "Improving Diagnostic Trust: An Explainable Deep Learning Framework for Genitourinary Cancer Prediction"',
      images: ['https://media.licdn.com/dms/image/v2/D4E22AQEMtWKaQO56cw/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1724324166595?e=1766016000&v=beta&t=E_Z57LchQhKBjPaiQ1_0GwUk8L6PSA12aRQjkJNNSuo','https://media.licdn.com/dms/image/v2/D4E22AQESB9GKeatRHw/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1724324167119?e=1766016000&v=beta&t=IpVC7vAlpSnNFMtQj6eltCaqYUpi_MgNB2Roo4iZIDM','https://media.licdn.com/dms/image/v2/D4E22AQEg8zcGyrkCBg/feedshare-shrink_1280/feedshare-shrink_1280/0/1724324164382?e=1766016000&v=beta&t=pat3KhUWsytxX4I77ibs08wqCCt0te6HCF4KergzqXc'],
      participants: 120,
      role: 'Organizer & Presenter',
    },
    {
      id: '5',
      title: 'OxML 2024 Summer School',
      date: '2024-08-10',
      location: 'University of Oxford, UK',
      type: 'workshop',
      description: 'Transformative experience at OxML 2024 Summer School focusing on groundbreaking ML applications for health and bio sectors. Connected with researchers from over 100 countries.',
      images: ['https://media.licdn.com/dms/image/v2/D4D22AQF2qMUjx-3oLQ/feedshare-shrink_800/feedshare-shrink_800/0/1720570646087?e=1766016000&v=beta&t=EZEvSckf-LPN3jXxtwODJ_d6viaAuhYHoQLHlhU6nLc', 'https://media.licdn.com/dms/image/v2/D4D22AQFGD8sv_eeKvw/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1697619442926?e=1766016000&v=beta&t=2cBw_pAXJBRiPzoheeq-r0mTz2MokkesWyGKPB8cj4Y','https://media.licdn.com/dms/image/v2/D4D22AQHNmIJxRhC-xw/feedshare-shrink_1280/feedshare-shrink_1280/0/1696527374020?e=1766016000&v=beta&t=sdr14CHSQ7M5mAP111nZSTN0GMsecdJA0szTR5d08HM'],
      participants: 300,
      role: 'Participant',
    },
    {
      id: '6',
      title: 'College of Science and Engineering Research and Innovation Day',
      date: '2024-06-10',
      location: 'University of Galway, Ireland',
      type: 'seminar',
      description: 'Presented research poster at University of Galway - College of Science and Engineering Research and Innovation Day 2024',
      images: ['https://media.licdn.com/dms/image/v2/D4E22AQEmaMYu9dq4Aw/feedshare-shrink_800/feedshare-shrink_800/0/1715281894711?e=1766016000&v=beta&t=S8o0zOeBQUj45Im9z9L6S-J_qyJ-0GFFEv3BUQLLtF8'],
      role: 'Presenter',
    },
    {
      id: '7',
      title: 'Analog Devices (ADI) Catalyst Visit',
      date: '2024-05-22',
      location: 'Limerick, Ireland',
      type: 'seminar',
      description: 'Insightful visit to Analog Devices (ADI) Catalyst for discussions on innovation and collaboration in AI technology',
      images: ['https://media.licdn.com/dms/image/v2/D4E22AQELyt_l7CHgkQ/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1709754243676?e=1766016000&v=beta&t=-Lm4VI2emrZ9D8wxPqhU0stBC7XyRPrnRBC1zU0sCWo','https://media.licdn.com/dms/image/v2/D4E22AQHF9yE5J-_dbw/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1709754249484?e=1766016000&v=beta&t=FuBr5CIHeuq6jwb_jmSBP2n75EZby0ggHIqoHSPTsBE','https://media.licdn.com/dms/image/v2/D4E22AQGaEuLnV7_zRA/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1709754244397?e=1766016000&v=beta&t=6h1iiV9JeHEOW08R3_YfmPZYqmDtEDPAdAahJdqz_jE'],
      role: 'Visitor',
    },
    {
      id: '8',
      title: 'Future Professional Skills Showcase 2024',
      date: '2024-04-18',
      location: 'Cork, Ireland',
      type: 'workshop',
      description: '2-day event with 200 PhD researchers and 30 industry partners including IBM, Huawei, Dell. Engaged in roundtable discussions on bridging academia-industry gap.',
      images: ['https://media.licdn.com/dms/image/v2/D4E22AQGS0mIxyR0INw/feedshare-shrink_800/feedshare-shrink_800/0/1707411202089?e=1766016000&v=beta&t=d-6lU7RnFJnc1q1P5dZLBvqMATJ1K9Uax6Wnsawidyc','https://media.licdn.com/dms/image/v2/D4E22AQHvm7J7xPD_CA/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1707411202205?e=1766016000&v=beta&t=2QgOR-XjGNuhW5u9zRMHX1Hha1IJUeDKUHMFQOdnnfk','https://media.licdn.com/dms/image/v2/D4E22AQGr51g1-4Sy4g/feedshare-shrink_1280/feedshare-shrink_1280/0/1707411204208?e=1766016000&v=beta&t=Kg1bez5kErKhgf5tynsF3lGh47_0OnhTiIm5wi7SFVA'],
      participants: 230,
      role: 'Participant',
    },
    {
      id: '9',
      title: 'CRT-AI Computer Vision Training Week',
      date: '2024-01-15',
      location: 'Dublin, Ireland',
      type: 'workshop',
      description: 'SFI Centre for Research Training in AI\'s Computer Vision Training Week kickoff with expert sessions fostering innovation and diversity in AI',
      images: ['https://media.licdn.com/dms/image/v2/D5622AQGIrGYQ4-L26w/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1705011296347?e=1766016000&v=beta&t=DFKtNJHh5FM-1D2uwGsgCOkRR18dFmkL4_U7Xneok2s','https://media.licdn.com/dms/image/v2/D5622AQE3dgACwkrgSw/feedshare-shrink_1280/feedshare-shrink_1280/0/1705011296243?e=1766016000&v=beta&t=80bUMCUnuLni9B0W0nN0zTlAGWJ3_CiBE3IArvHTIs4','https://media.licdn.com/dms/image/v2/D5622AQGldPd0kRThCA/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1705011298500?e=1766016000&v=beta&t=tRcRkfGKSolLVZokeiPcZcx92d4LlXzlcJguOT6KMNw'],
      participants: 150,
      role: 'Participant',
    },
    {
      id: '10',
      title: 'AtlanTec Festival',
      date: '2023-05-25',
      location: 'University of Galway, Ireland',
      type: 'conference',
      description: 'Fantastic day at AtlanTec Festival connecting communities and discussing technology innovation',
      images: ['https://media.licdn.com/dms/image/v2/D4E22AQF5Fyk7GSSguQ/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1715888915204?e=1766016000&v=beta&t=qzVNjUi2ScCJc77QaxST1VzX-YMWllabLNvTm_-PZRw','https://media.licdn.com/dms/image/v2/D4E22AQHK4e0jV7uVJw/feedshare-shrink_1280/feedshare-shrink_1280/0/1715888915756?e=1766016000&v=beta&t=gC9t3RvlGrYjWretcn7gdYCY3Ytx2sai73oi9E7c0_w','https://media.licdn.com/dms/image/v2/D4E22AQGKZCEldXjv7g/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1715888915950?e=1766016000&v=beta&t=8einlzsUeUZXLGgZ_BqFszSO5WXBpFaeUn2lNojeScc'],
      role: 'Attendee',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'conference' | 'seminar'>('all');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredEvents = events.filter(event => 
    filter === 'all' || event.type === filter
  );

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'conference': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100';
      case 'workshop': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100';
      case 'seminar': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100';
      case 'award': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3 sm:mb-4 text-gray-900 dark:text-slate-200">
          Events & Gallery
        </h2>
        <p className="text-base sm:text-lg text-center mb-8 sm:mb-12 text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
          Conferences, workshops, and events attended throughout my research journey
        </p>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-300 dark:hover:bg-slate-600'
            }`}
          >
            All Events
          </button>
          <button
            onClick={() => setFilter('conference')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'conference'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-300 dark:hover:bg-slate-600'
            }`}
          >
            Conferences
          </button>
          <button
            onClick={() => setFilter('seminar')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'seminar'
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-300 dark:hover:bg-slate-600'
            }`}
          >
            Seminars
          </button>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Event Header */}
              <div className="p-6 border-b border-gray-200 dark:border-slate-700">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(event.type)}`}>
                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                      </span>
                      {event.role && (
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-100">
                          {event.role}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600 dark:text-gray-400">{formatDate(event.date)}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                  <div className="flex items-center">
                    <MapPin size={16} className="mr-2" />
                    {event.location}
                  </div>
                  {event.participants && (
                    <div className="flex items-center">
                      <Users size={16} className="mr-2" />
                      {event.participants} participants
                    </div>
                  )}
                </div>

                <p className="text-gray-700 dark:text-gray-300">
                  {event.description}
                </p>
              </div>

              {/* Event Gallery */}
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <ImageIcon size={20} className="mr-2 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Event Gallery ({event.images.length} photos)
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {event.images.slice(0, 3).map((img, index) => (
                    <div
                      key={index}
                      className="relative aspect-square rounded-lg overflow-hidden cursor-pointer group"
                      onClick={() => {
                        setSelectedEvent(event);
                        setSelectedImage(img);
                      }}
                    >
                      <img
                        src={img}
                        alt={`${event.title} - Image ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                      {index === 2 && event.images.length > 3 && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <span className="text-white font-semibold">
                            +{event.images.length - 3} more
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {event.images.length > 0 && (
                  <button
                    onClick={() => setSelectedEvent(event)}
                    className="mt-4 text-primary-500 hover:text-primary-600 text-sm font-medium"
                  >
                    View all {event.images.length} photos →
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No events found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try selecting a different event type
            </p>
          </div>
        )}
      </div>

      {/* Image Modal */}
      {selectedEvent && selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-6xl">
            <button
              onClick={() => {
                setSelectedImage(null);
                setSelectedEvent(null);
              }}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 z-10"
            >
              <X size={32} />
            </button>

            <div className="flex flex-col lg:flex-row gap-6">
              {/* Main Image */}
              <div className="lg:w-2/3">
                <img
                  src={selectedImage}
                  alt="Event photo"
                  className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                />
              </div>

              {/* Thumbnails and Info */}
              <div className="lg:w-1/3">
                <div className="bg-slate-800/50 rounded-lg p-6 backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {selectedEvent.title}
                  </h3>
                  <div className="flex items-center text-gray-300 mb-4">
                    <Calendar size={16} className="mr-2" />
                    {formatDate(selectedEvent.date)}
                  </div>
                  <div className="flex items-center text-gray-300 mb-6">
                    <MapPin size={16} className="mr-2" />
                    {selectedEvent.location}
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-6">
                    {selectedEvent.images.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(img)}
                        className={`aspect-square rounded overflow-hidden ${
                          img === selectedImage ? 'ring-2 ring-primary-500' : ''
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>

                  <p className="text-gray-300 text-sm">
                    {selectedEvent.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;