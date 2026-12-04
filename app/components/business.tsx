
import React from 'react'
import {Store, Image, MessageSquare, Images} from 'lucide-react'

const Business = () => {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center text-center gap-8 px-4 md:px-8">

      {/* Text and features */}
      <div className="flex flex-col w-full md:w-1/2 gap-9">

        <p className="text-3xl md:text-5xl font-bold">
          As a business owner you can:
        </p>

        <div className="flex flex-col gap-5 w-full max-w-md mx-auto text-left">

                  <div className="bg-blue-300 min-h-50 w-full rounded-xl border border-white flex flex-col items-center text-center p-4 gap-2 ">
                      <div className="bg-white rounded-full p-2"><Store className="w-10 h-10" /></div>
                      <p className="text-xl font-bold">Build online Presence</p>
                      <p>Create a profile with business information, location and services</p>
                  </div>
                  <div className="bg-blue-300 min-h-50 w-full rounded-xl border border-white flex flex-col items-center text-center p-4 gap-2 ">
                      <div className="bg-white rounded-full p-2"><Image className="w-10 h-10" /></div>
                      <p className="text-xl font-bold">Showcase your work</p>
                      <p>Share posts, reels, stories and product updates</p>
          </div>  <div className="bg-blue-300 min-h-50 w-full rounded-xl border border-white flex flex-col items-center text-center p-4 gap-2 ">
                      <div className="bg-white rounded-full p-2"><MessageSquare className="w-10 h-10" /></div>
                      <p className="text-xl font-bold">Reach and engage customers</p>
                      <p>Receive messages, reviews and customer interactions</p>
          </div>
                
          

        </div>
      </div>

      {/* Image */}
      <div className="w-full md:w-1/2 flex items-center justify-center">
        <img
          src="/businessmasn.jpg"
          alt="Business owner"
          className="w-full max-w-lg h-auto object-contain"
        />
      </div>

    </div>
  )
}

export default Business
