"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, MapPin, Send, GitFork, Link2, CheckCircle, Loader2, Briefcase } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import type { PersonalInfo, Socials } from "@/types/portfolio";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

type FormData = z.infer<typeof schema>;

interface ContactProps {
  personal: PersonalInfo;
  socials: Socials;
}

const contactItems = [
  { icon: Mail, label: "Email", color: "from-red-500 to-pink-500" },
  { icon: Phone, label: "Phone", color: "from-green-500 to-teal-500" },
  { icon: MapPin, label: "Location", color: "from-indigo-500 to-purple-500" },
];

const socialLinks = [
  { icon: GitFork, label: "GitHub", color: "hover:bg-slate-900 hover:text-white hover:border-slate-900" },
  { icon: Link2, label: "LinkedIn", color: "hover:bg-blue-600 hover:text-white hover:border-blue-600" },
  // { icon: Share2, label: "Twitter", color: "hover:bg-sky-500 hover:text-white hover:border-sky-500" },
];

export default function Contact({ personal, socials }: ContactProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          // Make sure to add this to your .env.local file
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "", 
          ...data,
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setSubmitted(true);
        reset();
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        console.error("Failed to send message", result);
        alert("Failed to send message. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting form", error);
      alert("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const contactData = [
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}`, color: "from-red-500 to-pink-500" },
    { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone}`, color: "from-green-500 to-teal-500" },
    { icon: MapPin, label: "Location", value: personal.location, href: "#", color: "from-indigo-500 to-purple-500" },
  ];

  const socialData = [
    { icon: GitFork, label: "GitHub", href: socials.github, color: "hover:bg-slate-900 hover:text-white hover:border-slate-700 dark:hover:bg-white dark:hover:text-slate-900" },
    { icon: Link2, label: "LinkedIn", href: socials.linkedin, color: "hover:bg-blue-600 hover:text-white hover:border-blue-600" },
    { icon: Briefcase, label: "Twitter", href: socials.portfolio, color: "hover:bg-sky-500 hover:text-white hover:border-sky-500" },
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-50/20 to-transparent dark:via-indigo-950/10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Get In Touch"
          title="Let's Work"
          highlight="Together"
          description="Have a project in mind? I'd love to hear about it. Send me a message and I'll get back to you as soon as possible."
        />

        <div className="mt-14 grid lg:grid-cols-5 gap-12">
          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Contact Information
              </h3>
              <p className="text-sm text-slate-800 dark:text-slate-400 leading-relaxed">
                I&apos;m currently {personal.availability.toLowerCase()}. Feel free to reach out — I&apos;ll respond within 24 hours.
              </p>
            </div>

            <div className="space-y-3">
              {contactData.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/30 transition-all group"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md flex-shrink-0`}>
                    <item.icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mb-0.5">{item.label}</div>
                    <div className="text-sm font-medium text-slate-800 dark:text-slate-300 group-hover:text-indigo-500 transition-colors">
                      {item.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social */}
            <div>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-3">
                Find me online
              </div>
              <div className="flex gap-2">
                {socialData.map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                    whileHover={{ y: -2, scale: 1.05 }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 ${s.color} transition-all shadow-sm`}
                    aria-label={s.label}
                  >
                    <s.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="p-4 rounded-xl bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 border border-green-200 dark:border-green-800/30"
            >
              <div className="flex items-center gap-2 mb-1">
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-green-500"
                />
                <span className="text-sm font-semibold text-green-700 dark:text-green-400">
                  {personal.availability}
                </span>
              </div>
              <p className="text-xs text-green-600 dark:text-green-500">
                Available for freelance projects and full-time roles.
              </p>
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="relative p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-800 shadow-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-t-2xl" />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.5 }}
                      className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4"
                    >
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Message Sent!</h3>
                    <p className="text-slate-700 dark:text-slate-400 text-sm">
                      Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                          Name <span className="text-indigo-500">*</span>
                        </label>
                        <input
                          {...register("name")}
                          placeholder="Your full name"
                          className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/50 border ${
                            errors.name
                              ? "border-red-400 dark:border-red-500"
                              : "border-slate-200 dark:border-slate-700"
                          } text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all`}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                          Email <span className="text-indigo-500">*</span>
                        </label>
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="your@email.com"
                          className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/50 border ${
                            errors.email
                              ? "border-red-400 dark:border-red-500"
                              : "border-slate-200 dark:border-slate-700"
                          } text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Subject <span className="text-indigo-500">*</span>
                      </label>
                      <input
                        {...register("subject")}
                        placeholder="What's this about?"
                        className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/50 border ${
                          errors.subject
                            ? "border-red-400 dark:border-red-500"
                            : "border-slate-200 dark:border-slate-700"
                        } text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all`}
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Message <span className="text-indigo-500">*</span>
                      </label>
                      <textarea
                        {...register("message")}
                        rows={5}
                        placeholder="Tell me about your project, timeline, and budget..."
                        className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/50 border ${
                          errors.message
                            ? "border-red-400 dark:border-red-500"
                            : "border-slate-200 dark:border-slate-700"
                        } text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
                      )}
                    </div>

                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: loading ? 1 : 1.02, y: loading ? 0 : -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
