import { useEffect, useState } from "react";
import "./DispatchCommunity.css";

const ENDPOINT = "https://app-link-manager.vercel.app/api/settings?app=dispatch";
const CACHE_KEY = "dispatch:community-links:v1";
const EMPTY = { whatsapp: "", telegram: "" };

export function validateCommunityLinks(record) {
  if (record?.app_id !== "dispatch" || !record.links) throw new Error("Invalid app settings");
  const result = {};
  for (const key of ["whatsapp", "telegram"]) {
    const value = record.links[key];
    if (typeof value !== "string" || value.length > 1000) throw new Error("Invalid link");
    if (!value.trim()) { result[key] = ""; continue; }
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password) throw new Error("Invalid URL");
    result[key] = url.href;
  }
  return result;
}

function cachedLinks() {
  try { return validateCommunityLinks(JSON.parse(localStorage.getItem(CACHE_KEY))); }
  catch { return EMPTY; }
}

function ChannelIcon({ channel }) {
  return channel === "whatsapp" ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M21 11.5a9 9 0 0 1-13.3 7.9L3 21l1.6-4.7A9 9 0 1 1 21 11.5Z" strokeLinejoin="round" />
      <path d="M8.3 7.3c-.8 1.1-.3 3.1 1.7 5.1s4 2.5 5.1 1.7l1-1.1-2.4-1.3-.9.9a8 8 0 0 1-2.9-2.9l.9-.9-1.3-2.4Z" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="m21 3-4 18-6-6-4 3 1-7L21 3ZM8 11l9-5-6 9" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export default function DispatchCommunity() {
  const [links, setLinks] = useState(cachedLinks);

  useEffect(() => {
    let disposed = false;
    let active = null;
    async function refresh() {
      if (document.hidden || active) return;
      const controller = new AbortController();
      active = controller;
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(ENDPOINT, { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error("Settings unavailable");
        const next = validateCommunityLinks(await response.json());
        if (!disposed) {
          setLinks(next);
          try { localStorage.setItem(CACHE_KEY, JSON.stringify({ app_id: "dispatch", links: next })); }
          catch { /* Storage is optional. */ }
        }
      } catch { /* Keep the last working destinations when offline. */ }
      finally { clearTimeout(timeout); if (active === controller) active = null; }
    }
    refresh();
    const interval = setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    window.addEventListener("online", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      disposed = true; clearInterval(interval); active?.abort();
      window.removeEventListener("focus", refresh);
      window.removeEventListener("online", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return (
    <section className="dispatch-community" aria-labelledby="dispatch-community-title">
      <div className="dispatch-community__topline">
        <span className="dispatch-community__eyebrow">BEYOND THE HEADLINES</span>
        <span className="dispatch-community__edition">THE COMMUNITY EDITION</span>
      </div>
      <div className="dispatch-community__intro">
        <h2 id="dispatch-community-title">Good stories.<br /><em>Better connections.</em></h2>
        <p>Join the Dispatch community. Get to know us, stay in the loop, and be part of what comes next.</p>
      </div>
      <div className="dispatch-community__channels">
        {[
          { id: "whatsapp", name: "WhatsApp", description: "Stay close to the conversation", action: "Join on WhatsApp" },
          { id: "telegram", name: "Telegram", description: "Keep Dispatch within reach", action: "Join on Telegram" },
        ].map(channel => (
          <div className={`dispatch-community__channel dispatch-community__channel--${channel.id}`} key={channel.id}>
            <div className="dispatch-community__channel-heading">
              <span className="dispatch-community__icon"><ChannelIcon channel={channel.id} /></span>
              <span className="dispatch-community__channel-name">{channel.name}</span>
            </div>
            <p>{channel.description}</p>
            {links[channel.id] ? (
              <a href={links[channel.id]} target="_blank" rel="noopener noreferrer" className="dispatch-community__join">
                {channel.action}<span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="dispatch-community__pending">Channel coming soon</span>
            )}
          </div>
        ))}
      </div>
      <div className="dispatch-community__footer"><span className="dispatch-community__dot" aria-hidden="true" />Stay informed. Stay connected.</div>
    </section>
  );
}
