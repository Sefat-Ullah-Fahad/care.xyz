import React from 'react';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

export const metadata = {
  title: 'Contact Us | Care.xyz',
  description: 'Get in touch with Care.xyz for reliable caregiving services.',
};

const ContactPage = () => {
  return (
    // mt-20 যোগ করা হয়েছে যাতে ফিক্সড হেডারের নিচে কন্টেন্ট না লুকায়
    <div className="min-h-screen bg-gray-50 flex flex-col mt-20"> 
      
      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8"> 
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4">
              আমাদের সাথে যোগাযোগ করুন
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              আপনার পরিবার ও প্রিয়জনদের যত্নে আমরা সবসময় পাশে আছি।
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-white rounded-2xl shadow-xl overflow-hidden">
            
            {/* Contact Information Side (Left) */}
            <div className="lg:col-span-1 bg-blue-600 p-8 text-white">
              <h3 className="text-2xl font-bold mb-8">যোগাযোগের তথ্য</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <HiOutlinePhone className="text-2xl text-blue-200" />
                  <div>
                    <p className="font-semibold">ফোন করুন</p>
                    <p className="text-blue-100">+৮৮০ ১২৩৪ ৫৬৭৮৯০</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <HiOutlineMail className="text-2xl text-blue-200" />
                  <div>
                    <p className="font-semibold">ইমেইল করুন</p>
                    <p className="text-blue-100">support@care.xyz</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <HiOutlineLocationMarker className="text-2xl text-blue-200" />
                  <div>
                    <p className="font-semibold">ঠিকানা</p>
                    <p className="text-blue-100">বনানী, ঢাকা ১২১৩</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-blue-500">
                <div className="flex gap-4">
                  {[FaFacebookF, FaTwitter, FaLinkedinIn].map((Icon, idx) => (
                    <a key={idx} href="#" className="p-3 bg-blue-700 hover:bg-white hover:text-blue-600 rounded-full transition-all">
                      <Icon />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form Side (Right) */}
            <div className="lg:col-span-2 p-8 md:p-12">
              <form className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">নাম</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="আপনার নাম" />
                </div>
                <div className="col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">ইমেইল</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="ইমেইল এড্রেস" />
                </div>
                <div className="col-span-full">
                  <label className="block text-sm font-medium text-gray-700 mb-2">মেসেজ</label>
                  <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="আপনার মেসেজ লিখুন..."></textarea>
                </div>
                <div className="col-span-full">
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition-all shadow-md">
                    মেসেজ পাঠান
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;