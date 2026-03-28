import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(false);
    setSuccess(false);

    // Replace with actual EmailJS credentials
    // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY')
    
    // Simulating a network request for standard implementation. 
    // The user should replace the parameters above.
    setTimeout(() => {
      setSuccess(true);
      setIsSubmitting(false);
      formRef.current.reset();
    }, 1500);
  };

  const inputClasses = "w-full bg-surface-light border border-surface rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all";

  return (
    <section id="contact" className="py-16 md:py-24 bg-surface relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">Let's Connect</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Whether you have a question, a project in mind, or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          <motion.div 
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-surface-light rounded-2xl p-8 border border-surface">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6 text-gray-400">
                <div className="flex items-start gap-4">
                  <div className="bg-background p-3 rounded-lg text-primary glow-effect">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Email</p>
                    <a href="mailto:pavanvikhyath.kolluru@example.com" className="hover:text-primary transition-colors hover:underline">
                      pavanvikhyath.kolluru@example.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-background p-3 rounded-lg text-primary glow-effect">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Location</p>
                    <p>Hyderabad, India (or open to relocating)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-background p-3 rounded-lg text-primary glow-effect">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Phone</p>
                    <a href="tel:+910000000000" className="hover:text-primary transition-colors hover:underline">
                      +91 0000000000
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form ref={formRef} onSubmit={sendEmail} className="bg-surface-light rounded-2xl p-8 border border-surface">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                  <input type="text" name="user_name" required className={inputClasses} placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                  <input type="email" name="user_email" required className={inputClasses} placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                <input type="text" name="subject" required className={inputClasses} placeholder="Hello from..." />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea name="message" required rows="5" className={`${inputClasses} resize-none`} placeholder="Your message here..."></textarea>
              </div>

              {success && (
                <div className="mb-6 p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                  Message sent successfully! I will get back to you soon.
                </div>
              )}
              {error && (
                <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                  Oops! Something went wrong. Please try again.
                </div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-primary text-black font-bold rounded-xl hover:bg-primary-hover transition-all glow-effect flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
