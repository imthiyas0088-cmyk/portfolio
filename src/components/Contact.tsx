import React, { useState } from 'react';
import { SectionHeader } from './ui/SectionHeader';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const validate = () => {
    let isValid = true;
    const tempErrors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      tempErrors.name = 'Full Name is required.';
      isValid = false;
    }

    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required.';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Enter a valid email address.';
      isValid = false;
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Message field cannot be empty.';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    // Emulate API Call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative bg-background">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="Contact Me"
          subtitle="Get in touch for interview scheduling, placements, or technical queries."
          badge="10. Connect"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Info Details (Left Side) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <Card className="h-full flex flex-col justify-between" hoverEffect={false}>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold font-space text-white">Contact Details</h3>
                  <p className="text-xs text-mutedText mt-1">Feel free to call or mail me directly.</p>
                </div>

                <div className="space-y-4">
                  {/* Mail */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-mutedText block">Email Address</span>
                      <a href="mailto:Imthiyas0088@gmail.com" className="text-sm font-semibold text-text hover:text-primary transition-colors">
                        Imthiyas0088@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-mutedText block">Mobile Number</span>
                      <a href="tel:+919342605336" className="text-sm font-semibold text-text hover:text-primary transition-colors">
                        +91-9342605336
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-mutedText block">Current Residence</span>
                      <span className="text-sm font-semibold text-text">
                        Chennai, Tamil Nadu, India
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-primary/5 border border-primary/10 text-xs text-mutedText mt-6">
                <span className="font-semibold text-primary block mb-1">Relocation Info:</span>
                I am immediately available to relocate to any major tech hub (Bengaluru, Hyderabad, Pune, Mumbai, Noida, etc.) to begin a full-time role.
              </div>
            </Card>
          </div>

          {/* Contact Form (Right Side) */}
          <div className="lg:col-span-7">
            <Card hoverEffect={false}>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-white font-space">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2.5 rounded-lg bg-[#0F172A] border ${
                        errors.name ? 'border-red-500' : 'border-white/5 focus:border-primary/40'
                      } text-text text-sm transition-all focus:outline-none`}
                      placeholder="John Doe"
                    />
                    {errors.name && <span className="text-[10px] text-red-500 font-semibold flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.name}</span>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-white font-space">Email Address *</label>
                    <input
                      type="text"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2.5 rounded-lg bg-[#0F172A] border ${
                        errors.email ? 'border-red-500' : 'border-white/5 focus:border-primary/40'
                      } text-text text-sm transition-all focus:outline-none`}
                      placeholder="johndoe@example.com"
                    />
                    {errors.email && <span className="text-[10px] text-red-500 font-semibold flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.email}</span>}
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-white font-space">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0F172A] border border-white/5 focus:border-primary/40 text-text text-sm transition-all focus:outline-none"
                    placeholder="Interview Scheduling / Collaboration opportunity"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-white font-space">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2.5 rounded-lg bg-[#0F172A] border ${
                      errors.message ? 'border-red-500' : 'border-white/5 focus:border-primary/40'
                    } text-text text-sm transition-all focus:outline-none resize-none`}
                    placeholder="Write your message here..."
                  />
                  {errors.message && <span className="text-[10px] text-red-500 font-semibold flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.message}</span>}
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="glow"
                    className="w-full gap-2 justify-center py-3 font-semibold"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? (
                      <>Sending message...</>
                    ) : status === 'success' ? (
                      <span className="flex items-center gap-2 text-green-400">
                        <CheckCircle className="w-4 h-4" /> Message Sent Successfully!
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Message
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
