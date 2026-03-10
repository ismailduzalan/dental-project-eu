'use client';

import Image from 'next/image';
import { Globe, TrendingDown, Users, Heart } from 'lucide-react';

export default function MedicalTourism() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-white to-blue-50">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-15">
        <Image
          src="/medical-tourism-bg.jpg"
          alt="European and Turkish friendship in healthcare"
          fill
          className="object-cover"
          quality={90}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Dental Care Without Borders
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of European patients who trust SmilePerfect for world-class dental treatment at unbeatable prices
          </p>
        </div>

        {/* Why Choose Turkey */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Left side - Content */}
          <div className="flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Why European Patients Choose Turkey
            </h3>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                    <TrendingDown className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    60-80% Cost Savings
                  </h4>
                  <p className="text-gray-600">
                    Get premium dental treatment at 60-80% less than European prices. The same quality, at a fraction of the cost.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                    <Heart className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    World-Class Quality
                  </h4>
                  <p className="text-gray-600">
                    Our dentists are internationally trained and certified. We use the latest technology and premium materials.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100">
                    <Globe className="h-6 w-6 text-amber-600" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Complete Experience
                  </h4>
                  <p className="text-gray-600">
                    Combine your dental treatment with a memorable Turkish vacation. Visit historical sites while you heal.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Dedicated Patient Care
                  </h4>
                  <p className="text-gray-600">
                    We provide English-speaking coordinators, airport transfers, and accommodation assistance throughout your journey.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Statistics */}
          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-blue-500">
              <div className="text-4xl font-bold text-blue-600 mb-2">8,500+</div>
              <p className="text-gray-600 text-lg">European Patients Treated</p>
              <p className="text-sm text-gray-500 mt-2">Since establishing our international patient program</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-green-500">
              <div className="text-4xl font-bold text-green-600 mb-2">98%</div>
              <p className="text-gray-600 text-lg">Patient Satisfaction Rate</p>
              <p className="text-sm text-gray-500 mt-2">Verified reviews from international patients</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-amber-500">
              <div className="text-4xl font-bold text-amber-600 mb-2">25+</div>
              <p className="text-gray-600 text-lg">European Countries</p>
              <p className="text-sm text-gray-500 mt-2">We welcome patients from across Europe</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-purple-500">
              <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
              <p className="text-gray-600 text-lg">Warranty Guarantee</p>
              <p className="text-sm text-gray-500 mt-2">All our dental work comes with lifetime warranty</p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            How Your Journey Works
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Free Consultation</h4>
              <p className="text-sm text-gray-600">
                Share photos and details. Our dentists assess your needs via video call.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Treatment Plan</h4>
              <p className="text-sm text-gray-600">
                Receive a detailed plan with transparent pricing and timeline.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-amber-600">3</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Travel & Treatment</h4>
              <p className="text-sm text-gray-600">
                Fly to Istanbul. We handle transfers and accommodation. Get treated.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">4</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Follow-up Care</h4>
              <p className="text-sm text-gray-600">
                Lifetime follow-up support. We stay connected with your local dentist.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
