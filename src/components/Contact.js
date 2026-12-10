import React, { useEffect, useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone, FaDownload } from "react-icons/fa";
import { profile } from "../data";
import { SectionHead, publicUrl } from "./ui";

const WEB3FORMS_KEY = "cf1f12b8-429e-4eef-8599-de45ea96e0a7";
const INITIAL = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [v, setV] = useState(INITIAL);
  const [bot, setBot] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  useEffect(() => {
    if (status !== "sent") return;
    const t = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(t);
  }, [status]);

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          botcheck: bot,
          name: v.name,
          email: v.email,
          subject: v.subject || "Hello from your portfolio",
          message: v.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setV(INITIAL);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const links = [
    [FaEnvelope, "Email", profile.email, `mailto:${profile.email}`],
    [FaLinkedin, "LinkedIn", "Connect with me", profile.linkedin],
    [FaGithub, "GitHub", "knbcharron", profile.github],
    [FaPhone, "Phone", profile.phone.replace("+91", "+91 "), `tel:${profile.phone}`],
    [FaDownload, "Resume", "Download PDF", publicUrl(profile.resume)],
  ];
  return (
    <section id="contact" className="sec">
      <div className="wrap contact-grid">
        <div>
          <SectionHead kicker="Contact" title="Let's build something together." sub="Hiring, collaborating or just saying hello — I reply to every message." />
          <ul className="contact-list">
            {links.map(([Icon, label, text, href], i) => (
              <li key={label} data-reveal style={{ "--d": i }}>
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                  <Icon aria-hidden="true" /><span><b>{label}</b>{text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form className="card form" onSubmit={submit} data-reveal>
          <h3>Send a message</h3>
          <input
            type="checkbox"
            name="botcheck"
            className="sr-only"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            checked={bot}
            onChange={(e) => setBot(e.target.checked)}
          />
          <label>Name<input required value={v.name} onChange={set("name")} autoComplete="name" /></label>
          <label>Email<input required type="email" value={v.email} onChange={set("email")} autoComplete="email" /></label>
          <label>Subject<input value={v.subject} onChange={set("subject")} /></label>
          <label>Message<textarea required rows="5" value={v.message} onChange={set("message")} /></label>
          <button className="btn primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "sent" && <p className="form-status ok" role="status">Message sent! Thanks for reaching out.</p>}
          {status === "error" && (
            <p className="form-status err" role="alert">
              Could not send right now. Please email me directly at {profile.email}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
