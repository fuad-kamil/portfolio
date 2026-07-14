import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email.';
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message details.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    
    const recipient = 'fuadkamilmohammedl@gmail.com';
    const subject = encodeURIComponent(`Portfolio Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Fuad,\n\n${formData.message}\n\n---\nSender Name: ${formData.name}\nSender Email: ${formData.email}`
    );
    
    // Opens default mail app pre-filled
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  const handleReset = () => {
    setStatus('idle');
  };

  return (
    <section className="bento-card col-span-1 md:col-span-2 group relative overflow-hidden" id="contact-section">
      <div className="z-10 relative h-full flex flex-col justify-between">
        <div>
          <h2 className="text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            Send a Message
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 font-jakarta">
            Have a project, freelance request, or job opening? Reach out directly via the form below.
          </p>
        </div>

        {status !== 'success' ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name Field */}
              <div className="flex flex-col">
                <label htmlFor="form-name" className="text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  id="form-name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="John Doe"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white/5 dark:bg-zinc-950/20 text-sm font-jakarta focus:outline-none focus:ring-1 transition-all duration-300 ${
                    errors.name
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-zinc-200 dark:border-zinc-800/80 focus:border-emerald-500 focus:ring-emerald-500'
                  }`}
                  disabled={status === 'loading'}
                />
                {errors.name && (
                  <span className="text-[10px] font-bold text-red-500 mt-1 pl-1" id="name-error">
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Email Field */}
              <div className="flex flex-col">
                <label htmlFor="form-email" className="text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  id="form-email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="john@example.com"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white/5 dark:bg-zinc-950/20 text-sm font-jakarta focus:outline-none focus:ring-1 transition-all duration-300 ${
                    errors.email
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-zinc-200 dark:border-zinc-800/80 focus:border-emerald-500 focus:ring-emerald-500'
                  }`}
                  disabled={status === 'loading'}
                />
                {errors.email && (
                  <span className="text-[10px] font-bold text-red-500 mt-1 pl-1" id="email-error">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            {/* Message Field */}
            <div className="flex flex-col">
              <label htmlFor="form-message" className="text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                Message
              </label>
              <textarea
                id="form-message"
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                rows="4"
                placeholder="Let's build something awesome together..."
                className={`w-full px-4 py-2.5 rounded-xl border bg-white/5 dark:bg-zinc-950/20 text-sm font-jakarta focus:outline-none focus:ring-1 transition-all duration-300 ${
                  errors.message
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-zinc-200 dark:border-zinc-800/80 focus:border-emerald-500 focus:ring-emerald-500'
                }`}
                disabled={status === 'loading'}
              />
              {errors.message && (
                <span className="text-[10px] font-bold text-red-500 mt-1 pl-1" id="message-error">
                  {errors.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              id="form-submit-btn"
              disabled={status === 'loading'}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl text-sm font-bold text-white dark:text-zinc-950 bg-zinc-900 dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:scale-100 cursor-pointer"
            >
              {status === 'loading' ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white dark:border-zinc-950/30 dark:border-t-zinc-950 animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <span>Send Message</span>
              )}
            </button>
          </form>
        ) : (
          /* Success State View */
          <div className="flex flex-col items-center justify-center py-6 text-center" id="contact-success-state">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-4 animate-bounce">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-extrabold text-zinc-900 dark:text-white">
              Message Sent!
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm font-jakarta leading-relaxed">
              Thank you for reaching out. Fuad has received your message and will get back to you shortly.
            </p>
            <button
              type="button"
              id="success-reset-btn"
              onClick={handleReset}
              className="mt-6 px-5 py-2.5 rounded-xl text-xs font-bold bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/50 dark:border-zinc-800/80 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
