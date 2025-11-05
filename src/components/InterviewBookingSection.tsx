import { Check } from 'lucide-react';

export default function InterviewBookingSection() {
  return (
    <section className="py-20 px-6 text-center lg:text-left" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Section: Text Content */}
          <div className="lg:pr-8">
            <h2 className="text-5xl font-sans font-bold text-white mb-6 leading-tight">
              Book Interviews Without<br/>
              <span className="bg-gradient-to-b from-white to-gray-600 bg-clip-text text-transparent">the Back-and-Forth</span>
            </h2>
            
            <p className="text-lg font-sans font-normal mb-8 leading-relaxed" style={{ color: '#BBBBBB' }}>
              Simplify interview scheduling by letting candidates choose from available 
              time slots. Say goodbye to endless coordination.
            </p>

            {/* Feature List */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-white flex-shrink-0" />
                <span className="text-lg font-sans font-normal text-white">Smart scheduling links</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-white flex-shrink-0" />
                <span className="text-lg font-sans font-normal text-white">Calendar integration</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-white flex-shrink-0" />
                <span className="text-lg font-sans font-normal text-white">Automated reminders</span>
              </div>
            </div>

            
          </div>

          {/* Right Section: Dashboard Interface */}
          <div className="relative flex items-center justify-center">
            <img 
              src="https://res.cloudinary.com/doevp9obh/image/upload/v1759015512/ChatGPT_Image_Sep_28_2025_04_54_55_AM_k9o7pn.png"
              alt="Dashboard Interface"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}