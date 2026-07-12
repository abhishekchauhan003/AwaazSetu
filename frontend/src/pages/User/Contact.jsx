import { useState } from 'react';
import axios from 'axios';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/contact', formData);
      if (res.status === 200) {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      setStatus('Failed to send message. Please try again later.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-100 flex flex-col">
      <main className="flex-grow flex justify-center items-center p-4 sm:p-6">
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
          {/* Contact Information */}
          <div className="bg-white rounded-xl p-4 sm:p-8 shadow-xl border border-[#c4a777]/20 overflow-hidden">
            <h2 className="text-xl sm:text-2xl font-serif font-semibold mb-4 sm:mb-6 text-[#1a365d]">Get in Touch</h2>
            <p className="text-[#2c5282] mb-6 sm:mb-8 text-sm sm:text-base">
              AavajSetu India is your trusted partner in government complaint management. We're here to help you with any questions about our services, technical support, or general inquiries.
            </p>
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="bg-slate-50 p-2 sm:p-3 rounded-lg flex-shrink-0">
                  <FiMail className="w-5 h-5 sm:w-6 sm:h-6 text-[#1a365d]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium text-[#1a365d] text-sm sm:text-base">Email Us</h3>
                  <a href="mailto:AavajSetuindia.24x7@gmail.com" className="text-[#2c5282] hover:text-[#1a365d] transition-colors text-sm sm:text-base break-all">
                   AavajSetuindia.24x7@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="bg-slate-50 p-2 sm:p-3 rounded-lg flex-shrink-0">
                  <FiPhone className="w-5 h-5 sm:w-6 sm:h-6 text-[#1a365d]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium text-[#1a365d] text-sm sm:text-base">Call Us</h3>
                  <p className="text-[#2c5282] text-sm sm:text-base">24/7 Customer Support</p>
                  <p className="text-[#2c5282] text-sm sm:text-base">+91 1800-XXX-XXXX</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="bg-slate-50 p-2 sm:p-3 rounded-lg flex-shrink-0">
                  <FiMapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#1a365d]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium text-[#1a365d] text-sm sm:text-base">Visit Us</h3>
                  <p className="text-[#2c5282] text-sm sm:text-base">AavajSetu India Headquarters<br />Bangalore, Karnataka, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-xl p-4 sm:p-8 shadow-xl border border-[#c4a777]/20 overflow-hidden">
            <h1 className="text-xl sm:text-2xl font-serif font-semibold mb-4 sm:mb-6 border-b border-[#c4a777]/20 pb-3 sm:pb-4 text-[#1a365d]">
              Send us a Message
            </h1>

            <div className="space-y-4 sm:space-y-6">
              <label className="block">
                <span className="block font-medium mb-2 text-[#1a365d] text-sm sm:text-base">Name</span>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    minlength="3" 
                    maxlength="30" 
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#c4a777]/30 p-2 sm:p-3 pl-3 sm:pl-4 text-[#1a365d] text-sm sm:text-base
                      focus:outline-none focus:ring-2 focus:ring-[#c4a777] focus:border-transparent
                      transition duration-200 placeholder-[#2c5282]/50"
                    required
                  />
                </div>
              </label>

              <label className="block">
                <span className="block font-medium mb-2 text-[#1a365d] text-sm sm:text-base">Email</span>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    maxlength="254"
                    minlength="5"
                    size="30"
                    pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="w-full rounded-xl border border-[#c4a777]/30 p-2 sm:p-3 pl-3 sm:pl-4 text-[#1a365d] text-sm sm:text-base
                      focus:outline-none focus:ring-2 focus:ring-[#c4a777] focus:border-transparent
                      transition duration-200 placeholder-[#2c5282]/50"
                    required
                  />
                </div>
              </label>

              <label className="block">
                <span className="block font-medium mb-2 text-[#1a365d] text-sm sm:text-base">Message</span>
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Write your message here..."
                    className="w-full rounded-xl border border-[#c4a777]/30 p-2 sm:p-3 pl-3 sm:pl-4 text-[#1a365d] text-sm sm:text-base
                      focus:outline-none focus:ring-2 focus:ring-[#c4a777] focus:border-transparent
                      transition duration-200 placeholder-[#2c5282]/50 resize-none"
                    required
                  />
                </div>
              </label>

              <button
                type="submit"
                className="w-full bg-[#1a365d] text-white font-medium py-2 sm:py-3 px-3 sm:px-4 rounded-xl text-sm sm:text-base
                  hover:bg-[#2c5282] focus:outline-none focus:ring-2 focus:ring-[#c4a777] focus:ring-offset-2
                  transition duration-200 transform hover:scale-[1.02] active:scale-[0.98]
                  flex items-center justify-center space-x-2"
              >
                <FiSend className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Send Message</span>
              </button>

              {status && (
                <p className={`text-center mt-3 sm:mt-4 text-sm sm:text-base ${
                  status.includes('successfully') ? 'text-[#2c5282]' : 'text-rose-600'
                }`}>
                  {status}
                </p>
              )}
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
