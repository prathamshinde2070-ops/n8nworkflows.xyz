import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Phone, Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" className="relative overflow-hidden bg-charcoal py-24 md:py-32">
      <div className="absolute -bottom-32 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-ember/15 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Book a Build"
          title="Ready to transform your car?"
          description="Tell us about your vehicle and goals — we'll follow up within one business day with a quote and timeline."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8"
          >
            {submitted ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-4 text-center">
                <CheckCircle2 size={48} className="text-amber" />
                <h3 className="text-2xl text-white">Request received</h3>
                <p className="max-w-sm text-sm text-smoke">
                  Thanks for reaching out — our team will call or email you within one
                  business day to confirm your appointment.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name" placeholder="John Carter" required />
                  <Field label="Phone Number" placeholder="(555) 123-4567" type="tel" required />
                </div>
                <Field label="Email" placeholder="you@example.com" type="email" required />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Vehicle Make & Model" placeholder="2022 BMW M3" required />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wide text-smoke">
                      Service Interested In
                    </label>
                    <select
                      required
                      className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-ember"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option>Detailing Package</option>
                      <option>Ceramic Coating</option>
                      <option>Performance Modification</option>
                      <option>Body & Wrap</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-smoke">
                    Tell us about your project
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Goals, timeline, parts you have in mind..."
                    className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-ember"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-shine mt-2 inline-flex items-center justify-center rounded-md bg-gradient-to-r from-ember to-amber px-8 py-4 text-sm font-bold uppercase tracking-wide text-ink"
                >
                  Request Appointment
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="glass rounded-2xl p-7">
              <h3 className="text-xl text-white">Visit the Workshop</h3>
              <div className="mt-5 flex flex-col gap-4 text-sm text-mist">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-amber" />
                  1420 Industrial Pkwy, Suite 8, Austin, TX 78701
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={18} className="mt-0.5 shrink-0 text-amber" />
                  (555) 123-4567
                </div>
                <div className="flex items-start gap-3">
                  <Mail size={18} className="mt-0.5 shrink-0 text-amber" />
                  book@apexdetailing.com
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-7">
              <h3 className="text-xl text-white">Hours</h3>
              <div className="mt-5 flex flex-col gap-2.5 text-sm text-mist">
                <div className="flex justify-between border-b border-white/5 pb-2.5">
                  <span>Mon – Fri</span>
                  <span className="text-white">8:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2.5">
                  <span>Saturday</span>
                  <span className="text-white">9:00 AM – 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-white">Closed</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wide text-smoke">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-smoke/50 focus:border-ember"
      />
    </div>
  );
}
