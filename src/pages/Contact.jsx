import { useState } from "react";
import { EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin } from "@phosphor-icons/react";

const initialForm = { name: "", email: "", subject: "", message: "" };
const successMessage = "Message sent successfully! Thank you for reaching out. I'll get back to you soon.";

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submitForm(event) {
    event.preventDefault();
    setStatus({ type: "", message: "" });
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your message could not be sent. Please try again.");
      setForm(initialForm);
      setStatus({ type: "success", message: successMessage });
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Unable to reach the email service. Please try again later." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page-shell inner-page">
      <section className="page-heading">
        <span className="eyebrow">LET&apos;S CONNECT</span>
        <h1>Have something in <span>mind?</span></h1>
        <p>For collaborations, feedback, project enquiries or just to say hello.</p>
      </section>
      <section className="contact-layout">
        <aside className="contact-aside">
          <div className="contact-aside-icon"><EnvelopeSimple size={23} /></div>
          <h2>Let&apos;s make something meaningful.</h2>
          <p>Share what you&apos;re working on or what you&apos;d like to explore. I&apos;ll get back to you as soon as I can.</p>
          <div className="contact-detail"><MapPin size={18} /><span>India</span></div>
          <div className="contact-socials">
            <a href="https://github.com/subh-ui" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubLogo size={20} /></a>
            <a href="https://www.linkedin.com/in/subhrajeet-biswas-79a415237" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinLogo size={20} /></a>
          </div>
          <span className="contact-decoration" aria-hidden="true" />
        </aside>
        <form className="contact-form" onSubmit={submitForm}>
          <div className="form-row">
            <label>Full name<input name="name" autoComplete="name" value={form.name} onChange={updateField} required minLength={2} maxLength={100} placeholder="Your name" /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={updateField} required maxLength={254} placeholder="you@example.com" /></label>
          </div>
          <label>Subject / enquiry type
            <select name="subject" value={form.subject} onChange={updateField} required>
              <option value="" disabled>Select a subject</option>
              <option value="Collaboration">Collaboration</option>
              <option value="Feedback">Feedback</option>
              <option value="Project Enquiry">Project Enquiry</option>
              <option value="Opportunity">Opportunity</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label>Message<textarea name="message" value={form.message} onChange={updateField} required minLength={10} maxLength={5000} rows={6} placeholder="Tell me a little about it..." /></label>
          <div className="form-submit-row">
            <button type="submit" className="button button-primary" disabled={submitting}>
              {submitting ? "Sending message..." : "Send message"} {!submitting && <EnvelopeSimple size={18} />}
            </button>
            <span>Your details are only used to reply to you.</span>
          </div>
          {status.message && <p className={`form-status form-status-${status.type}`} role="status">{status.message}</p>}
        </form>
      </section>
    </main>
  );
}
