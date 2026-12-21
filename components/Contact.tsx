"use client";

import { useState, type FormEvent } from "react";

import { motion } from "framer-motion";

import {
  Mail,
  MapPin,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  MessageSquare,
  Briefcase,
  Sparkles,
} from "lucide-react";

import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
} from "react-icons/fa";

import { portfolio } from "@/data/portfolio";

const contactLinks = [
  {
    title: "Email",
    value: portfolio.email,
    href: `mailto:${portfolio.email}`,
    icon: Mail,
    color: "text-purple-400",
    background: "bg-purple-500/10",
  },
  {
    title: "LinkedIn",
    value: "Connect with me",
    href: portfolio.linkedin,
    icon: Linkedin,
    color: "text-blue-400",
    background: "bg-blue-500/10",
  },
  {
    title: "GitHub",
    value: "Explore my repositories",
    href: portfolio.github,
    icon: Github,
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const [status, setStatus] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        portfolio.email
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setStatus(
        `Please copy this email manually: ${portfolio.email}`
      );
    }
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      form.subject.trim()
    );

    const body = encodeURIComponent(
      `Hello Astin,

${form.message.trim()}

Regards,
${form.name.trim()}
Email: ${form.email.trim()}`
    );

    window.location.href =
      `mailto:${portfolio.email}?subject=${subject}&body=${body}`;

    setStatus(
      "Send the draft in your email app. If it did not open, copy my email address above."
    );
  };

  const inputClass = `
    w-full rounded-xl px-4 py-3.5
    bg-white/5 border border-white/10
    text-white text-sm outline-none
    placeholder:text-gray-600
    focus:border-purple-500/60
    focus:bg-purple-500/5
    transition
  `;

  return (
    <section
      id="contact"
      className="relative py-24 px-6 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >

          <div className="flex items-center gap-2
          text-purple-400 mb-4">

            <MessageSquare size={18} />

            <span className="text-sm tracking-widest">
              09 / GET IN TOUCH
            </span>

          </div>

          <h2 className="text-4xl md:text-6xl font-bold">
            Let&apos;s Build{" "}

            <span className="gradient-text">
              Something Amazing.
            </span>
          </h2>

          <p className="text-gray-400 mt-5
          max-w-2xl leading-relaxed">

            Have an exciting opportunity, an innovative
            project, or just want to connect?
            I&apos;d love to hear from you.

          </p>

        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">

          {/* Left Contact Information */}

          <div className="lg:col-span-2 space-y-5">

            {/* Availability Card */}

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl
              p-7 relative overflow-hidden"
            >

              <div className="absolute -top-10 -right-10
              w-40 h-40 rounded-full
              bg-green-500/10 blur-3xl
              pointer-events-none" />

              <div className="flex items-center gap-3 mb-5">

                <span className="relative flex w-3 h-3">

                  <span className="absolute inline-flex
                  w-full h-full rounded-full
                  bg-green-400 animate-ping opacity-75" />

                  <span className="relative inline-flex
                  w-3 h-3 rounded-full bg-green-500" />

                </span>

                <span className="text-green-400
                text-sm font-medium">

                  {portfolio.availability}

                </span>

              </div>

              <Briefcase
                size={32}
                className="text-purple-400 mb-4"
              />

              <h3 className="text-xl font-semibold">
                Available for Opportunities
              </h3>

              <p className="text-gray-400 text-sm
              leading-relaxed mt-3">

                Open to full-time roles, internships,
                innovative projects and professional
                collaborations.

              </p>

              <div className="flex flex-wrap gap-2 mt-5">

                {[
                  "AI / ML",
                  "Generative AI",
                  "Full Stack",
                  "Python",
                  "Data Analytics",
                ].map((role) => (

                  <span
                    key={role}
                    className="px-3 py-1.5 rounded-lg
                    text-xs text-purple-300
                    bg-purple-500/10
                    border border-purple-500/15"
                  >
                    {role}
                  </span>

                ))}

              </div>

            </motion.div>

            {/* Contact Links */}

            {contactLinks
              .filter((item) => Boolean(item.href))
              .map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card rounded-2xl p-5
                    flex items-center gap-4
                    hover:border-purple-500/40 transition"
                  >

                    <div
                      className={`w-12 h-12 rounded-xl
                      flex items-center justify-center
                      shrink-0 ${item.background}`}
                    >

                      <Icon
                        size={23}
                        className={item.color}
                      />

                    </div>

                    <a
                      href={item.href}
                      target={
                        item.title === "Email"
                          ? undefined
                          : "_blank"
                      }
                      rel="noopener noreferrer"
                      className="flex-1 min-w-0"
                    >

                      <h3 className="font-medium">
                        {item.title}
                      </h3>

                      <p className="text-xs text-gray-400
                      mt-1 break-all">

                        {item.value}

                      </p>

                    </a>

                    {item.title === "Email" ? (

                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        title="Copy email address"
                        className="p-2 text-gray-400
                        hover:text-purple-400
                        cursor-pointer transition"
                      >

                        {copied ? (

                          <Check
                            size={19}
                            className="text-green-400"
                          />

                        ) : (

                          <Copy size={19} />

                        )}

                      </button>

                    ) : (

                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.title}`}
                        className="text-gray-500
                        hover:text-purple-400 transition"
                      >

                        <ArrowUpRight size={20} />

                      </a>

                    )}

                  </motion.div>
                );
              })}

            {/* Location */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-5
              flex items-center gap-4"
            >

              <div className="w-12 h-12 rounded-xl
              bg-cyan-500/10 flex items-center
              justify-center shrink-0">

                <MapPin
                  size={23}
                  className="text-cyan-400"
                />

              </div>

              <div>

                <h3 className="font-medium">
                  Location
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                  {portfolio.location}
                </p>

              </div>

            </motion.div>

          </div>

          {/* Right Contact Form */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 glass-card
            rounded-3xl p-6 md:p-10
            relative overflow-hidden"
          >

            <div className="absolute top-0 right-0
            w-56 h-56 rounded-full
            bg-purple-500/10 blur-3xl
            pointer-events-none" />

            <div className="relative z-10">

              <div className="flex items-center gap-3 mb-4">

                <div className="w-12 h-12 rounded-xl
                bg-purple-500/15
                flex items-center justify-center">

                  <Send
                    size={23}
                    className="text-purple-400"
                  />

                </div>

                <h3 className="text-2xl font-bold">
                  Send a Message
                </h3>

              </div>

              <p className="text-gray-400 text-sm mb-8">
                Fill in the details below to start a
                conversation.
              </p>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                <div className="grid sm:grid-cols-2 gap-5">

                  {/* Name */}

                  <div>

                    <label
                      htmlFor="contact-name"
                      className="block text-sm
                      text-gray-300 mb-2"
                    >
                      Your Name
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      value={form.name}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          name: event.target.value,
                        })
                      }
                      placeholder="John Doe"
                      className={inputClass}
                    />

                  </div>

                  {/* Email */}

                  <div>

                    <label
                      htmlFor="contact-email"
                      className="block text-sm
                      text-gray-300 mb-2"
                    >
                      Email Address
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      value={form.email}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          email: event.target.value,
                        })
                      }
                      placeholder="john@example.com"
                      className={inputClass}
                    />

                  </div>

                </div>

                {/* Subject */}

                <div>

                  <label
                    htmlFor="contact-subject"
                    className="block text-sm
                    text-gray-300 mb-2"
                  >
                    Subject
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    required
                    maxLength={150}
                    value={form.subject}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        subject: event.target.value,
                      })
                    }
                    placeholder="Job opportunity or collaboration"
                    className={inputClass}
                  />

                </div>

                {/* Message */}

                <div>

                  <label
                    htmlFor="contact-message"
                    className="block text-sm
                    text-gray-300 mb-2"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="contact-message"
                    required
                    rows={7}
                    maxLength={2000}
                    value={form.message}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        message: event.target.value,
                      })
                    }
                    placeholder="Tell me about your opportunity..."
                    className={`${inputClass} resize-y`}
                  />

                  <p className="text-xs text-gray-500
                  text-right mt-2">

                    {form.message.length}/2000

                  </p>

                </div>

                {/* Submit Button */}

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="glow-button w-full
                  flex items-center justify-center
                  gap-3 py-4 rounded-xl
                  font-semibold cursor-pointer"
                >

                  <Send size={19} />

                  Open Email Draft

                  <ArrowUpRight size={19} />

                </motion.button>

                {status && (

                  <div
                    role="status"
                    className="flex items-start gap-3
                    p-4 rounded-xl
                    bg-purple-500/10
                    border border-purple-500/20
                    text-purple-300 text-sm"
                  >

                    <Sparkles
                      size={18}
                      className="shrink-0"
                    />

                    {status}

                  </div>

                )}

              </form>

              <p className="text-xs text-gray-500
              text-center mt-6">

                Your message will open in your default
                email application.

              </p>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}