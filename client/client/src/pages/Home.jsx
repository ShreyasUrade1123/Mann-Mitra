import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import image1 from '../assets/illustration_1.png'
import image2 from '../assets/illustration_2.png'
import image5 from '../assets/illustration.png'
import image6 from '../assets/illustration_6.png'
import image10 from '../assets/illustration_10.png'

const Home = () => {
  const { t } = useTranslation()

  // Data for the "Your Path to Well-being" section (Services)
  const featuresData = [
    {
      title: 'Verified Anonymity',
      description: 'Verify your student status with your college ID. You will be anonymous to all peers. Your identity is held confidentially by an admin for emergency situations only.',
      buttonText: 'Explore',
      buttonColor: 'bg-[#EBC76B] hover:bg-[#DAB55A] text-white', // Pastel Gold
      path: '/about'
    },
    {
      title: 'Smart First-Aid Chatbot',
      description: 'Get instant support and severity assessment from our AI, with direct referrals to counsellors for serious cases.',
      buttonText: 'Explore',
      buttonColor: 'bg-[#8CD0C3] hover:bg-[#7ABFB2] text-white', // Pastel Teal
      path: '/chat'
    },
    {
      title: 'Secure Appointments',
      description: 'Privately book online or in-person sessions with our professional counsellors. All bookings are strictly confidential.',
      buttonText: 'Explore',
      buttonColor: 'bg-[#E5A0A5] hover:bg-[#D48F94] text-white', // Pastel Pink
      path: '/booking'
    },
    {
      title: 'Guided Peer Support',
      description: 'Share issues anonymously in our safe, filtered forum. Trained peers provide guidance and help maintain a supportive, judgment-free environment.',
      buttonText: 'Explore',
      buttonColor: 'bg-[#4A5568] hover:bg-[#2D3748] text-white', // Dark Slate
      path: '/forum'
    },
    {
      title: 'Learn & Get Certified',
      description: 'Access a library of wellness guides, audios, and videos. Complete our training pathways to earn your certificate and volunteer as a peer supporter.',
      buttonText: 'Explore',
      buttonColor: 'bg-[#BD8E70] hover:bg-[#AC7D5F] text-white', // Pastel Brown
      path: '/resources'
    },
    {
      title: 'Centralized Admin Portal',
      description: 'Manage counsellors, certify student volunteers, and view anonymous wellness analytics and reports from a single, secure interface.',
      buttonText: 'Explore',
      buttonColor: 'bg-[#7B8B9E] hover:bg-[#6A7A8D] text-white', // Pastel Blue-Grey
      path: '/admin/login'
    },
  ];

  return (
    <div className="min-h-screen bg-transparent"> {/* Changed base to transparent as requested */}

      {/* Hero Section - Rounded Card */}
      <section className="relative mx-4 mt-4 min-h-[75vh] flex flex-col justify-center pt-20 pb-32 overflow-hidden bg-[#F9E6D0] rounded-[3rem]">

        {/* Decorative elements - Keeping existing logic but can be adjusted for exact visual if needed */}
        {/* Top Right */}
        <img
          src={image1}
          alt="Abstract shape"
          className="absolute top-0 right-0 w-64 md:w-96 opacity-90 pointer-events-none"
        />
        {/* Bottom Left */}
        <img
          src={image2}
          alt="Abstract shape"
          className="absolute bottom-0 left-0 w-64 md:w-96 opacity-90 pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-bricolage text-[#1A3438] mb-6 tracking-tight">
            Mann-Mitra
          </h1>

          <p className="text-xl md:text-2xl text-[#1A3438]/90 font-medium font-bricolage mb-8 max-w-4xl mx-auto leading-relaxed">
            Digital psychological support for students - Stress-free,
            stigma-free, accessible mental health solution
          </p>

          <p className="text-lg text-[#404040] mb-12 max-w-2xl mx-auto leading-relaxed font-bricolage">
            Your trusted companion for the mental wellness,
            connecting you with AI support professional counsellors
            peer guidance , and cultural resources
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/chat"
              className="inline-flex items-center justify-center px-10 py-3.5 bg-[#1A3438] text-white text-lg font-semibold font-bricolage rounded-full hover:bg-[#132629] transition-all shadow-lg hover:shadow-xl w-48"
            >
              Talk To
            </Link>
            <Link
              to="/booking" // Or resources depending on flow, usually Get Started goes to main feature or signup
              className="inline-flex items-center justify-center px-10 py-3.5 bg-[#1A3438] text-white text-lg font-semibold font-bricolage rounded-full hover:bg-[#132629] transition-all shadow-lg hover:shadow-xl w-48"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Container - Increased spacing as requested */}
      <div className="bg-transparent relative z-20 mt-32 pb-20">

        {/* How It Works Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="pl-4 md:pl-8">
              <p className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase mb-4 font-bricolage">
                HOW IT WORKS
              </p>
              <h2 className="text-5xl md:text-6xl font-bold font-bricolage text-[#1A3438] mb-8 leading-[1.1]">
                We Help You<br />
                Prioritize Your<br />
                Mental Health
              </h2>
              <p className="text-lg text-gray-600 mb-10 max-w-md leading-relaxed font-bricolage">
                Book online chat, video call, or online
                sessions with professional counsellors.
                Confidential and Secure
              </p>
              <Link
                to="/booking"
                className="inline-flex items-center justify-center px-8 py-3 bg-[#1A3438] text-white font-semibold font-bricolage rounded-full hover:bg-[#132629] transition-all shadow-lg"
              >
                Counsellor Talk
              </Link>
            </div>

            {/* Right: Dark Card Image */}
            <div className="relative">
              <div className="bg-[#1A3438] rounded-[2.5rem] p-12 md:p-16 flex items-center justify-center aspect-square shadow-2xl overflow-hidden relative">
                {/* Abstract circular patterns in background could go here if available as SVGs */}
                <div className="absolute inset-0 bg-[url('/path-to-noise.png')] opacity-10 mix-blend-overlay"></div>

                {/* Central Image - Increased size */}
                <img
                  src={image5}
                  alt="Mental Health Illustration"
                  className="w-full h-auto object-contain max-w-lg relative z-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Your Path to Well-being (Services) Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase mb-3">
              SERVICES
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A3438] mb-6">
              Your Path to<br />Well-being
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover expert guidance for a healthier
              mind and balanced life.
            </p>
          </div>

          <div className="flex flex-col gap-6">

            {/* Top Row: Buddy & Resource Hub */}
            <div className="grid md:grid-cols-2 gap-6">

              {/* Buddy Card - Beige */}
              <div className="bg-[#F9E6D0] rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden flex flex-col items-start justify-center min-h-[400px]">
                <div className="relative z-10 max-w-md">
                  <h3 className="text-3xl md:text-4xl font-bold font-bricolage text-[#1A3438] mb-4">
                    Buddy
                  </h3>
                  <p className="text-[#1A3438]/80 text-lg mb-8 font-manrope leading-relaxed">
                    An AI-powered, voice-enabled chatbot offering confidential
                    mental health first aid in multiple regional languages.
                  </p>
                  <Link
                    to="/chat"
                    className="inline-flex items-center justify-center px-8 py-3 bg-transparent border border-[#1A3438] text-[#1A3438] font-semibold rounded-full hover:bg-[#1A3438] hover:text-white transition-all duration-300"
                  >
                    Learn More
                  </Link>
                </div>
                {/* Decorative Image 10 - Bottom Right */}
                <img
                  src={image10}
                  alt="Buddy Decoration"
                  className="absolute bottom-0 right-0 w-48 md:w-64 opacity-90 object-contain pointer-events-none"
                />
              </div>

              {/* Resource Hub Card - White */}
              <div className="bg-white rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden flex flex-col items-start justify-center min-h-[400px] border border-gray-100 shadow-sm">
                <div className="relative z-10 max-w-md">
                  <h3 className="text-3xl md:text-4xl font-bold font-bricolage text-[#1A3438] mb-4">
                    Resource Hub
                  </h3>
                  <p className="text-[#1A3438]/80 text-lg mb-8 font-manrope leading-relaxed">
                    Videos, relaxation audios, guides, and
                    courses with certification option.
                    Curated content in multiple languages
                  </p>
                  <Link
                    to="/resources"
                    className="inline-flex items-center justify-center px-8 py-3 bg-transparent border border-[#1A3438] text-[#1A3438] font-semibold rounded-full hover:bg-[#1A3438] hover:text-white transition-all duration-300"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Row: Peer Talk - Full Width */}
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden border border-gray-100 shadow-sm">
              <div className="grid md:grid-cols-2 gap-12 items-center">

                <div className="relative z-10">
                  <h3 className="text-3xl md:text-4xl font-bold font-bricolage text-[#1A3438] mb-6">
                    Peer Talk
                  </h3>
                  <div className="text-[#1A3438]/80 text-lg mb-8 font-manrope space-y-6 leading-relaxed">
                    <p>
                      Anonymously connect with fellow students in a safe,
                      moderated space. Share experiences and find support from a
                      community that understands.
                    </p>
                    <p>
                      Our discussions are guided by trained peer supporters to
                      ensure conversations are always constructive and empathetic.
                    </p>
                  </div>
                  <Link
                    to="/forum"
                    className="inline-flex items-center justify-center px-8 py-3 bg-[#1A3438] text-white font-semibold rounded-full hover:bg-[#132629] transition-all duration-300 shadow-lg"
                  >
                    Learn More
                  </Link>
                </div>

                {/* Right Image 6 */}
                <div className="relative flex justify-center items-center h-full">
                  <img
                    src={image6}
                    alt="Peer Talk Reference"
                    className="w-full max-w-md h-auto object-contain"
                  />
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* Resources for Your Well-being (Grid Section) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 mb-20">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase mb-3 font-bricolage">
              EXPLORE & LEARN
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A3438] mb-6 font-bricolage">
              Resources for<br />
              Your Well-being
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-bricolage">
              Explore expert insights, self-care guides,
              and tools to support your mental health.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresData.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-[2.5rem] p-10 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 group border border-gray-100 shadow-sm"
              >
                <h3 className="text-2xl font-bold font-bricolage text-[#1A3438] mb-6">
                  {/* Split title to matching lines if needed, or let it flow */}
                  {feature.title}
                </h3>
                <p className="text-gray-500 mb-8 flex-grow leading-relaxed font-manrope text-sm md:text-base">
                  {feature.description}
                </p>
                <Link
                  to={feature.path}
                  className={`inline-flex items-center justify-center px-10 py-3 font-semibold rounded-full shadow-md transition-transform active:scale-95 ${feature.buttonColor}`}
                >
                  {feature.buttonText}
                </Link>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}

export default Home