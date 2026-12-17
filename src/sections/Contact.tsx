import { useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import Section from "./Main";

const EMAIL = "hariharanp@myyahoo.com";

const details = [
  { label: "Phone", value: "+91 93455 44942", href: "tel:+919345544942" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/hariharanprogrammer",
    href: "https://linkedin.com/in/hariharanprogrammer",
  },
  { label: "GitHub", value: "github.com/Hariharan0007", href: "https://github.com/Hariharan0007" },
  { label: "Location", value: "Tiruppur, Tamil Nadu, India" },
];

const ContactSection = () => {
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // There is no backend: this hands a pre-filled draft to the visitor's email app.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <Section
      id="contact"
      title="Get in touch"
      subtitle="Hiring for a full-stack role, or have a project in mind? I'm open to remote work worldwide."
    >
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <a href={`mailto:${EMAIL}`} className="link break-words font-display text-xl font-semibold sm:text-2xl">
            {EMAIL}
          </a>
          <div className="mt-5">
            <button onClick={copyEmail} className="btn btn-secondary">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>

          <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {details.map((item) => (
              <div key={item.label} className="grid grid-cols-[6rem_1fr] gap-4 py-4 text-sm">
                <dt className="text-gray-400">{item.label}</dt>
                <dd className="break-words text-white">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="link"
                      {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-white">
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              value={form.name}
              onChange={update}
              className="field"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-white">
              Your email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={update}
              className="field"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-white">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={6}
              value={form.message}
              onChange={update}
              className="field resize-y"
            />
          </div>
          <button type="submit" className="btn btn-primary w-full sm:w-auto">
            <Send className="h-4 w-4" />
            Write email
          </button>
          <p className="text-sm text-gray-400" role="status">
            {opened
              ? `Your email app should now be open with this message. If nothing happened, write to ${EMAIL}.`
              : "This opens your email app with the message filled in."}
          </p>
        </form>
      </div>
    </Section>
  );
};

export default ContactSection;
