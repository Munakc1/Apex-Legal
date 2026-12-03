"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "disclaimer-accepted";

export function DisclaimerModal() {
  const [open, setOpen] = useState(false);

  // Show the popup only if the visitor has not agreed before
  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) !== "yes") setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  // Stop the page behind from scrolling while the popup is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const agree = () => {
    try {
      localStorage.setItem(KEY, "yes");
    } catch {}
    setOpen(false);
  };

  if (!open) return null;

  const pStyle = {
    margin: "0 0 12px",
    fontSize: "14px",
    lineHeight: 1.65,
    color: "#5b6b82",
  } as const;

  const linkStyle = { color: "#1f6feb", textDecoration: "underline" } as const;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="disc-title"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(11, 31, 58, 0.65)",
        display: "grid",
        placeItems: "center",
        padding: "16px",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          color: "#0b1f3a",
          borderRadius: "14px",
          maxWidth: "560px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "28px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
          fontFamily: '"Segoe UI", system-ui, sans-serif',
        }}
      >
        <h2
          id="disc-title"
          style={{ margin: "0 0 12px", fontSize: "22px", color: "#0b3a75" }}
        >
          Disclaimer
        </h2>

        <p style={pStyle}>
          The content of this website (www.theapexlegal.com) is provided solely
          for general informational purposes and should not be construed as
          solicitation or advertisement. Nothing contained on this website
          shall be interpreted as legal advice or as an attempt to solicit or
          advertise legal services. Accessing or using this website does not
          create, nor is it intended to create, an advocate-client or
          lawyer-client relationship between Apex Legal and any visitor.
        </p>

        <p style={pStyle}>
          While reasonable care has been taken to ensure that the information
          published on this website is accurate and up to date, Apex Legal
          makes no representation or warranty, express or implied, regarding
          its accuracy, completeness or reliability. Apex Legal shall not be
          responsible or liable for any loss or damage arising from any
          reliance placed on such information, including any errors, omissions
          or interpretation thereof. Visitors are advised to independently
          verify the information and seek appropriate professional advice
          before acting upon it.
        </p>

        <p style={pStyle}>
          This website uses cookies to enhance website functionality, improve
          usability and provide a better user experience. By continuing to
          access or use this website, subject to your applicable privacy
          settings and consent preferences, you acknowledge the use of cookies
          in accordance with our Cookie Policy.
        </p>

        <p style={{ ...pStyle, margin: "0 0 20px" }}>
          By accessing or using this website, you acknowledge that you have read
          and agree to be bound by our{" "}
          <Link href="/terms-of-use" style={linkStyle}>
            Terms of Use
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" style={linkStyle}>
            Privacy Policy
          </Link>
          .
        </p>

        <button
          type="button"
          onClick={agree}
          style={{
            background: "#1f6feb",
            color: "#ffffff",
            border: 0,
            borderRadius: "8px",
            padding: "11px 28px",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          I Agree
        </button>
      </div>
    </div>
  );
}