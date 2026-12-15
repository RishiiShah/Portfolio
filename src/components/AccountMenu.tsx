"use client";

import { useEffect, useRef, useState } from "react";
import { bio } from "@/data";
import { CloseIcon, DevpostIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

/** The avatar in the header, opening a Google-account-style card. */
export default function AccountMenu() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bio.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${bio.email}`;
    }
  };

  const initial = bio.preferredGivenName[0];

  return (
    <div className="account" ref={root}>
      <button
        ref={button}
        className="avatar"
        aria-label={`${bio.preferredName}, profile`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="account-card"
        onClick={() => setOpen((o) => !o)}
      >
        <span>{initial}</span>
      </button>
      {!open && (
        <span className="avatar-tip" role="tooltip">
          <b>{bio.preferredName}</b>
          {bio.email}
        </span>
      )}

      {open && (
        <div id="account-card" className="account-card" role="dialog" aria-label={`${bio.preferredName}, profile`}>
          <div className="account-head">
            <span className="account-email">{bio.email}</span>
            <button className="account-close" aria-label="Close" onClick={() => (setOpen(false), button.current?.focus())}>
              <CloseIcon />
            </button>
          </div>

          <span className="account-avatar" aria-hidden>
            <span>{initial}</span>
          </span>
          <p className="account-hi">Hi, {bio.preferredGivenName}!</p>
          <p className="account-role">{bio.title}</p>

          <a ref={first} href={`mailto:${bio.email}`} className="account-cta">
            Get in touch
          </a>

          <div className="account-pair">
            <a href={bio.linkedin}>
              <LinkedInIcon />
              LinkedIn
            </a>
            <a href={bio.github}>
              <GitHubIcon />
              GitHub
            </a>
          </div>

          <ul className="account-list">
            <li>
              <a href={bio.profiles[0]}>
                <DevpostIcon />
                Hackathon projects on Devpost
              </a>
            </li>
            <li>
              <button onClick={copy}>
                <MailIcon />
                <span aria-live="polite">{copied ? "Copied to clipboard" : "Copy email address"}</span>
              </button>
            </li>
          </ul>

          <p className="account-foot">{bio.location}</p>
        </div>
      )}
    </div>
  );
}
