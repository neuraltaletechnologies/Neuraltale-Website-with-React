'use client'

import PageIntro from './PageIntro'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Clock, Phone } from 'lucide-react'

export default function LocationMap() {
  return (
    <section className="bg-corporate-paper">
      <PageIntro title="Visit our" highlight="office" description="Find our Dar es Salaam office, check opening hours or call ahead to plan your visit." icon={MapPin} />
      <div className="site-container py-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Office Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="min-w-0 break-words"
          >
            <div className="bg-white rounded-2xl p-5 sm:p-8 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <MapPin className="w-6 h-6 text-corporate-ocean mr-3" />
                Office Location
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-lg bg-corporate-mist">
                    <MapPin className="w-5 h-5 text-corporate-ocean" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Address</h4>
                    <p className="text-gray-600">
                      Dar es Salaam, Tanzania<br />
                      East Africa
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-lg bg-teal-100">
                    <Clock className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Business Hours</h4>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 6:00 PM EAT<br />
                      Saturday: 10:00 AM - 2:00 PM EAT<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-lg bg-teal-100">
                    <Phone className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Contact</h4>
                    <p className="text-gray-600">
                      +255 653 520 829<br />
                      info@neuraltale.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-lg bg-corporate-mist">
                    <Navigation className="w-5 h-5 text-corporate-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Getting Here</h4>
                    <p className="text-gray-600">
                      Easily accessible by public transport<br />
                      Parking available nearby
                    </p>
                  </div>
                </div>
              </div>

              <motion.a
                href="https://share.google/3p81T0Dd6xJG0WYHj"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-8 bg-corporate-primary text-white px-6 py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300"
              >
                <Navigation className="w-5 h-5" />
                <span>Get Directions</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="relative w-full h-96 rounded-xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d505753.23108748734!2d39.26395814999999!3d-6.7923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4b3e2d6b1ee3%3A0x7e7e7e7e7e7e7e7e!2sDar%20es%20Salaam%2C%20Tanzania!5e0!3m2!1sen!2sus!4v1635789012345!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="NEURALTALE Office Location"
                  className="rounded-lg border-0"
                />
                
                {/* Custom overlay for interactivity */}
                <div className="absolute inset-0 bg-corporate-primary/5 pointer-events-none rounded-lg" />
              </div>
              
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-500">
                  Click and drag to explore the map
                </p>
              </div>
            </div>
          </motion.div>
        </div>

  
      </div>
    </section>
  )
}