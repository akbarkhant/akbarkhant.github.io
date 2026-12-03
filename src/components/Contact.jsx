import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  RotateCcw,
  Send,
  Twitter,
  Code2,
  X,
} from 'lucide-react';
import { contactDetails, socialLinks } from '../data/portfolioData.js';
import './Contact.css';

const socialIcons = { Github, Linkedin, Twitter, Code2, Mail };

function getErrors(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (!values.projectType) errors.projectType = 'Choose a project type.';
  if (!values.message.trim()) errors.message = 'Tell me a little about your project.';
  else if (values.message.trim().length < 20) errors.message = 'Please add a little more detail (at least 20 characters).';
  return errors;
}

function getScopeMessage(scope) {
  if (!scope) return '';
  return [
    'Project scope starter',
    `Estimated delivery: ${scope.timeline}`,
    'Selected requirements:',
    ...scope.items.map((item) => `• ${item}`),
    `Recommended starting stack: ${scope.stack.join(', ')}`,
  ].join('\n');
}

function makeMailto(values) {
  const subject = `Project inquiry: ${values.projectType}`;
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Project type: ${values.projectType}`,
    '',
    values.message.trim(),
  ].join('\n');
  return `mailto:${contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact({ scopeInquiry, onClearScope }) {
  const [values, setValues] = useState({ name: '', email: '', projectType: '', message: '' });
  const [touched, setTouched] = useState({});
  const [submissionState, setSubmissionState] = useState('idle');
  const [reference, setReference] = useState('');
  const [toast, setToast] = useState('');
  const errors = getErrors(values);
  const scopeMessage = getScopeMessage(scopeInquiry);

  useEffect(() => {
    if (!scopeInquiry) return;
    setValues((current) => ({ ...current, message: scopeMessage }));
    setTouched((current) => ({ ...current, message: true }));
    setSubmissionState('idle');
    setReference('');
  }, [scopeInquiry, scopeMessage]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(''), 3500);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const fieldError = (name) => (submissionState !== 'idle' || touched[name] ? errors[name] : '');

  const updateField = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (submissionState === 'submitted') {
      setSubmissionState('idle');
      setReference('');
    }
  };

  const validate = () => {
    if (!Object.keys(errors).length) return true;
    const firstInvalid = Object.keys(errors)[0];
    document.getElementById(firstInvalid)?.focus();
    return false;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({ name: true, email: true, projectType: true, message: true });
    if (!validate()) return;

    setSubmissionState('submitting');
    window.setTimeout(() => {
      setReference(`AK-${Date.now().toString(36).toUpperCase()}`);
      setSubmissionState('submitted');
    }, 450);
  };

  const handleEmailOpen = () => {
    setTouched({ name: true, email: true, projectType: true, message: true });
    if (!validate()) return;
    window.location.href = makeMailto(values);
    setToast('Your project brief is ready in your email client.');
  };

  const clearScope = () => {
    setValues((current) => ({
      ...current,
      message: current.message === scopeMessage ? '' : current.message,
    }));
    setTouched((current) => ({ ...current, message: false }));
    setSubmissionState('idle');
    setReference('');
    onClearScope();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactDetails.email);
      setToast('Email address copied to clipboard.');
    } catch {
      setToast(`Clipboard access is unavailable. Email me at ${contactDetails.email}`);
    }
  };

  const editBrief = () => {
    setSubmissionState('idle');
    setReference('');
  };

  return (
    <>
      <section className="section section-light contact-section" id="contact">
        <div className="container contact-layout">
          <div className="contact-intro">
            <p className="eyebrow">Start a conversation</p>
            <h2>Have a system to build?</h2>
            <p>Share a few details. Your brief stays in this browser until you choose to send it by email.</p>
            <div className="contact-email-block">
              <span>DIRECT EMAIL</span>
              <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
              <button type="button" className="copy-email-button" onClick={copyEmail}>
                <Copy size={14} aria-hidden="true" /> Copy Email
              </button>
            </div>
            <div className="social-links" aria-label="Social profiles">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];
                const isEmail = social.href.startsWith('mailto:');
                return (
                  <a
                    href={social.href}
                    key={social.label}
                    aria-label={social.label}
                    title={social.label}
                    target={isEmail ? undefined : '_blank'}
                    rel={isEmail ? undefined : 'noreferrer'}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="contact-workflow">
            {scopeInquiry && (
              <section className="brief-summary" aria-labelledby="brief-summary-title">
                <div className="brief-summary-heading">
                  <div>
                    <span className="form-step">SCOPE ESTIMATOR</span>
                    <h3 id="brief-summary-title">Project brief summary</h3>
                  </div>
                  <button className="clear-scope-button" type="button" onClick={clearScope}>
                    <X size={14} aria-hidden="true" /> Clear Scope
                  </button>
                </div>
                <div className="brief-timeline">
                  <span>Indicative timeline</span>
                  <strong>{scopeInquiry.timeline}</strong>
                </div>
                <div className="brief-items">
                  {scopeInquiry.items.map((item) => (
                    <span key={item}><Check size={13} aria-hidden="true" />{item}</span>
                  ))}
                </div>
                <div className="brief-stack">
                  <span>Starting stack</span>
                  <p>{scopeInquiry.stack.join(' · ')}</p>
                </div>
              </section>
            )}

            {submissionState === 'submitted' ? (
              <section className="submission-confirmation" aria-live="polite">
                <span className="confirmation-icon"><CheckCircle2 size={25} /></span>
                <p className="form-step">BRIEF PREPARED</p>
                <h3>Your project brief is ready.</h3>
                <p className="confirmation-reference">Reference: <strong>{reference}</strong></p>
                <div className="confirmation-summary">
                  <span>{values.projectType}</span>
                  <p>{values.message}</p>
                </div>
                <p className="confirmation-note">
                  This confirmation is local to this browser session; nothing has been sent to or stored on a server. Open your email client to deliver the brief.
                </p>
                <div className="confirmation-actions">
                  <button className="button button-primary" type="button" onClick={handleEmailOpen}>
                    Open in Email Client (mailto:) <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                  <button className="button button-light" type="button" onClick={editBrief}>
                    Edit brief <RotateCcw size={14} aria-hidden="true" />
                  </button>
                </div>
              </section>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form-heading">
                  <div><span className="form-step">01 / INQUIRY</span><h3>Tell me about your project</h3></div>
                  <Mail size={20} aria-hidden="true" />
                </div>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="name">Your name</label>
                    <input id="name" name="name" autoComplete="name" placeholder="Jane Smith" value={values.name} onChange={updateField} onBlur={() => setTouched((current) => ({ ...current, name: true }))} aria-invalid={Boolean(fieldError('name'))} aria-describedby={fieldError('name') ? 'name-error' : undefined} />
                    {fieldError('name') && <span className="field-error" id="name-error">{fieldError('name')}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Work email</label>
                    <input id="email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" value={values.email} onChange={updateField} onBlur={() => setTouched((current) => ({ ...current, email: true }))} aria-invalid={Boolean(fieldError('email'))} aria-describedby={fieldError('email') ? 'email-error' : undefined} />
                    {fieldError('email') && <span className="field-error" id="email-error">{fieldError('email')}</span>}
                  </div>
                  <div className="form-field form-field-wide">
                    <label htmlFor="projectType">Project type</label>
                    <select id="projectType" name="projectType" value={values.projectType} onChange={updateField} onBlur={() => setTouched((current) => ({ ...current, projectType: true }))} aria-invalid={Boolean(fieldError('projectType'))} aria-describedby={fieldError('projectType') ? 'projectType-error' : undefined}>
                      <option value="">Select a project type</option>
                      {contactDetails.projectTypes.map((type) => <option key={type}>{type}</option>)}
                    </select>
                    {fieldError('projectType') && <span className="field-error" id="projectType-error">{fieldError('projectType')}</span>}
                  </div>
                  <div className="form-field form-field-wide">
                    <label htmlFor="message">Project details</label>
                    <textarea id="message" name="message" rows="5" placeholder="What are you building, and what would a successful outcome look like?" value={values.message} onChange={updateField} onBlur={() => setTouched((current) => ({ ...current, message: true }))} aria-invalid={Boolean(fieldError('message'))} aria-describedby={fieldError('message') ? 'message-error' : undefined} />
                    {fieldError('message') && <span className="field-error" id="message-error">{fieldError('message')}</span>}
                  </div>
                </div>
                <div className="form-submit-row">
                  <p><Check size={14} aria-hidden="true" /> Your brief stays in this browser until you choose to email it.</p>
                  <div className="form-submit-actions">
                    <button className="button button-light" type="button" onClick={handleEmailOpen}>
                      Open in Email Client (mailto:)
                    </button>
                    <button className="button button-primary" type="submit" disabled={submissionState === 'submitting'}>
                      {submissionState === 'submitting' ? 'Preparing brief…' : 'Prepare brief'}
                      {submissionState === 'submitting' ? null : <Send size={14} aria-hidden="true" />}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="footer-brand" href="#home">AK<span>.</span></a>
          <span>© {new Date().getFullYear()} Akbar Khan. Built with care.</span>
          <a href="#home">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </footer>
      {toast && <div className="contact-toast" role="status" aria-live="polite"><Check size={16} />{toast}</div>}
    </>
  );
}
