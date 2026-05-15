"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Send, MapPin, Phone, Github, Linkedin } from "lucide-react";
import { Section } from "../Section";
import { contact } from "@/data/portfolio";

/**
 * Contact section with form (frontend-only) and social links.
 */
export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend-only: show success state
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <Section
      id="contact"
      title="Contact"
      subtitle={contact.cta}
    >
      <div ref={ref} className="grid gap-10 md:grid-cols-2 md:gap-16">
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="group flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-none border border-border bg-muted text-accent transition-colors group-hover:bg-accent/10">
                <Mail className="h-4 w-4" />
              </div>
              <span className="text-sm">{contact.email}</span>
            </a>
            {contact.phones.map((phone, index) => (
              <div key={index} className="flex items-center gap-3 text-muted-foreground">
                <div className="flex h-10 w-10 items-center justify-center rounded-none border border-border bg-muted text-accent">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="text-sm">{phone}</span>
              </div>
            ))}
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="flex h-10 w-10 items-center justify-center rounded-none border border-border bg-muted text-accent">
                <MapPin className="h-4 w-4" />
              </div>
              <span className="text-sm">{contact.location}</span>
            </div>
          </div>

          {/* Social links */}
          <div className="flex gap-3 pt-2">
            <a
              href={contact.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-none border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={contact.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-none border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col gap-4"
        >
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
            className="rounded-none border border-border bg-card px-4 py-3 text-sm text-foreground placeholder-muted-foreground outline-none transition-colors focus:border-accent"
          />
          <input
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
            className="rounded-none border border-border bg-card px-4 py-3 text-sm text-foreground placeholder-muted-foreground outline-none transition-colors focus:border-accent"
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            required
            className="resize-none rounded-none border border-border bg-card px-4 py-3 text-sm text-foreground placeholder-muted-foreground outline-none transition-colors focus:border-accent"
          />
          <button
            type="submit"
            disabled={submitted}
            className="terminal-button flex items-center justify-center gap-2 rounded-none px-6 py-3 text-sm font-medium text-foreground transition-all disabled:opacity-70"
          >
            {submitted ? (
              "Message Sent ✓"
            ) : (
              <>
                Send Message
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}
