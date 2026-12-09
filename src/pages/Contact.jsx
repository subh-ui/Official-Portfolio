import { useRef, useState } from "react";
import { EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin } from "@phosphor-icons/react";

const initialForm = { name: "", email: "", subject: "", message: "" };
const successMessage = "Message sent successfully! Thank you for reaching out. I'll get back to you soon.";
const subjects = ["Collaboration", "Feedback", "Project Enquiry", "Opportunity", "Other"];
const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

function validateForm(form) {
  const errors = {};
  const name = form.name.trim();
  const email = form.email.trim();
  const message = form.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2 || name.length > 100) errors.name = "Your name must be between 2 and 100 characters.";

  if (!email) errors.email = "Please enter your email address.";
  else if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) errors.email = "Please enter a valid email address.";

  if (!subjects.includes(form.subject)) errors.subject = "Please choose an enquiry type.";

  if (!message) errors.message = "Please enter a message.";
  else if (message.length < 10 || message.length > 5000) {
    errors.message = "Your message must be between 10 and 5,000 characters.";
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    setStatus({ type: "", message: "" });
  }

  async function submitForm(event) {
    event.preventDefault();
    if (submittingRef.current) return;

    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: "error", message: "Please correct the highlighted fields and try again." });
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    setStatus({ type: "", message: "" });
    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject,
          message: form.message.trim(),
        }),
      });
      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error("Unable to reach the email service. Please try again later.");
      }
      if (!response.ok) {
        throw new Error(result.error || "Your message could not be sent. Please try again.");
      }
      setForm(initialForm);
      setErrors({});
      setStatus({ type: "success", message: successMessage });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof TypeError
          ? "Unable to reach the email service. Please try again later."
          : error.message || "Your message could not be sent. Please try again.",
      });
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  function fieldProps(name) {
    return {
      id: name,
      name,
      value: form[name],
      onChange: updateField,
      disabled: submitting,
      required: true,
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
      "aria-required": true,
    };
  }

  return (
    <main className="page-shell inner-page">
      <section className="page-heading">
        <span className="eyebrow">LET&apos;S CONNECT</span>
        <h1>Have something in <span>mind?</span></h1>
        <p>For collaborations, feedback, project enquiries, opportunities or just to say hello.</p>
      </section>
      <section className="contact-layout">
        <aside className="contact-aside">
          <div className="contact-aside-icon"><EnvelopeSimple size={23} /></div>
          <h2>Let&apos;s make something meaningful.</h2>
          <p>Share what you&apos;re working on or what you&apos;d like to explore. I&apos;ll get back to you as soon as I can.</p>
          <div className="contact-detail"><MapPin size={18} /><span>India</span></div>
          <div className="contact-socials">
            <a href="https://github.com/subh-ui" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubLogo size={20} /></a>
            <a href="https://www.linkedin.com/in/subhrajeet-biswas-79a415237" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinLogo size={20} /></a>
          </div>
          <span className="contact-decoration" aria-hidden="true" />
        </aside>
        <form className="contact-form" onSubmit={submitForm} noValidate>
          <div className="form-row">
            <label htmlFor="name">
              Full name
              <input {...fieldProps("name")} autoComplete="name" minLength={2} maxLength={100} placeholder="Your name" />
              {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
            </label>
            <label htmlFor="email">
              Email address
              <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" />
              {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
            </label>
          </div>
          <label htmlFor="subject">
            Subject / enquiry type
            <select {...fieldProps("subject")}>
              <option value="" disabled>Select a subject</option>
              {subjects.map((subject) => <option value={subject} key={subject}>{subject}</option>)}
            </select>
            {errors.subject && <span className="field-error" id="subject-error">{errors.subject}</span>}
          </label>
          <label htmlFor="message">
            Message
            <textarea {...fieldProps("message")} minLength={10} maxLength={5000} rows={6} placeholder="Tell me a little about it..." />
            {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
          </label>
          <div className="form-submit-row">
            <button type="submit" className="button button-primary" disabled={submitting}>
              {submitting ? "Sending message..." : "Send message"} {!submitting && <EnvelopeSimple size={18} />}
            </button>
            <span>Your details are only used to reply to you.</span>
          </div>
          {status.message && (
            <p className={`form-status form-status-${status.type}`} role={status.type === "error" ? "alert" : "status"}>
              {status.message}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
