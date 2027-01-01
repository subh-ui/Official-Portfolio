import { useRef, useState } from "react";
import {
  Briefcase,
  Check,
  Code,
  EnvelopeSimple,
  GithubLogo,
  Handshake,
  LinkedinLogo,
  MapPin,
} from "@phosphor-icons/react";

const initialForm = { name: "", email: "", subject: "", message: "" };
const successMessage = "Message sent successfully! Thank you for reaching out. I'll get back to you soon.";
const subjects = ["Collaboration", "Feedback", "Project Enquiry", "Opportunity", "Other"];
const messageTemplates = [
  {
    id: "hiring",
    label: "Interested in Hiring",
    Icon: Briefcase,
    message: `Hello Subhrajeet,

I am interested in discussing a job opportunity with you.

Position:
Company:
Job Type:
Location / Work Mode:
Required Skills:

Additional Details:

Looking forward to hearing from you.`,
  },
  {
    id: "connect",
    label: "Let's Connect",
    Icon: Handshake,
    message: `Hello Subhrajeet,

I would like to connect with you and discuss the following:

Topic of Discussion:
Preferred Date:
Preferred Time:

Additional Details:

Looking forward to connecting with you.`,
  },
  {
    id: "website-development",
    label: "Website Development",
    Icon: Code,
    message: `Hello Subhrajeet,

I am interested in discussing a website development project with you.

Business / Project Name:
Website Type:
Project Requirements:
Estimated Budget:
Expected Timeline:

Additional Details:

Looking forward to discussing the project with you.`,
  },
];
const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

function isUnfilledTemplateMessage(message) {
  const normalizedMessage = message.replace(/\s+/g, " ").trim();
  return messageTemplates.some(
    ({ message: templateMessage }) =>
      normalizedMessage === templateMessage.replace(/\s+/g, " ").trim(),
  );
}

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
  else if (isUnfilledTemplateMessage(message)) {
    errors.message = "Please add details to your message before sending.";
  } else if (message.length < 10 || message.length > 5000) {
    errors.message = "Your message must be between 10 and 5,000 characters.";
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const messageRef = useRef(null);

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

  function clearMessageError() {
    setErrors((current) => {
      if (!current.message) return current;
      const next = { ...current };
      delete next.message;
      return next;
    });
  }

  function selectTemplate(template) {
    if (template.id === selectedTemplate) return;

    const currentTemplate = messageTemplates.find(({ id }) => id === selectedTemplate);
    const hasUnsentMessage = currentTemplate
      ? form.message !== currentTemplate.message
      : form.message.length > 0;

    if (
      hasUnsentMessage &&
      !window.confirm("Selecting a different template will replace your current message. Continue?")
    ) {
      return;
    }

    setSelectedTemplate(template.id);
    setForm((current) => ({ ...current, message: template.message }));
    clearMessageError();
    setStatus({ type: "", message: "" });
  }

  function clearMessage() {
    setForm((current) => ({ ...current, message: "" }));
    setSelectedTemplate(null);
    clearMessageError();
    setStatus({ type: "", message: "" });
    messageRef.current?.focus();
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
      setSelectedTemplate(null);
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
        <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
        <h1>LET&apos;S <span>UNITE</span></h1>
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
          <section className="message-template-section" aria-labelledby="message-template-title">
            <div className="message-template-heading">
              <div>
                <h2 id="message-template-title">Choose a Message Template</h2>
                <p>Select a template to get started, or write your own message.</p>
              </div>
              <button
                type="button"
                className="message-clear-button"
                onClick={clearMessage}
                disabled={submitting || (!form.message && !selectedTemplate)}
              >
                Clear Message
              </button>
            </div>
            <div className="message-template-options">
              {messageTemplates.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  className="message-template-option"
                  aria-pressed={selectedTemplate === template.id}
                  onClick={() => selectTemplate(template)}
                  disabled={submitting}
                >
                  <template.Icon size={18} aria-hidden="true" />
                  <span className="message-template-option-label">{template.label}</span>
                  {selectedTemplate === template.id && <Check size={16} aria-hidden="true" />}
                </button>
              ))}
            </div>
          </section>
          <label htmlFor="message">
            Message
            <textarea
              {...fieldProps("message")}
              ref={messageRef}
              minLength={10}
              maxLength={5000}
              rows={6}
              placeholder="Tell me a little about it..."
            />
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
