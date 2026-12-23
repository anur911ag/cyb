/**
 * Edit contact details, engagements, and testimonials before publishing.
 */
window.SITE_CONFIG = {
  companyName: "Pentrive",
  logoTagline: "Cybersecurity consultancy · Gurgaon",
  foundedLabel: "Independent consultancy · Gurgaon, India",
  email: "singhharshita1234@gmail.com",
  phone: "+91 8447084927",
  address: {
    line1: "Gurgaon",
    line2: "Haryana",
    country: "India",
  },
  social: {
    // Add the real LinkedIn URL here when ready; a falsy value hides the footer link.
    linkedin: "",
  },
  hero: {
    headline: "Cybersecurity consultancy for organizations that need clarity, compliance, and control.",
    subhead:
      "Independent security consulting led by Harshita Singh—Certified Ethical Hacker with 3+ years of hands-on experience in vulnerability assessment, penetration testing, and secure development practices across web, API, and mobile platforms.",
    ctaPrimary: "Request a consultation",
    ctaSecondary: "Our services",
  },
  heroAside: {
    heading: "What clients engage us for",
    items: [
      {
        label: "Vulnerability assessment & pentesting",
        text: "Web applications, APIs (REST & SOAP), and mobile platforms—tested with industry-standard tooling and methodologies.",
      },
      {
        label: "Secure SDLC & DevSecOps",
        text: "SAST/DAST integration, OWASP Top 10 remediation, and secure coding practices embedded in your engineering workflow.",
      },
      {
        label: "Security training & advisory",
        text: "OWASP and AI security awareness, OSINT-driven threat insight, and practical guidance for engineering teams.",
      },
    ],
  },
  stats: [
    { value: "3+", label: "Years in cybersecurity" },
    { value: "4", label: "Industry certifications" },
    { value: "2", label: "Hall of Fame recognitions" },
    { value: "100%", label: "Independent, hands-on delivery" },
  ],
  about: {
    title: "About our practice",
    lead: "Pentrive is an independent cybersecurity consultancy focused on measurable security outcomes—not generic checklists.",
    paragraphs: [
      "Founded by Harshita Singh, a Certified Ethical Hacker with 3+ years in the field, Pentrive helps businesses find and fix real vulnerabilities across web applications, APIs, and mobile platforms.",
      "Every engagement is scoped to your priorities: technical depth for engineering teams, executive-ready summaries for leadership, and a remediation path that respects your timeline and resources.",
    ],
    principal: {
      name: "Harshita Singh",
      title: "Founder & Principal Consultant",
      bio: "Certified Ethical Hacker (EC-Council) with 3+ years of experience in vulnerability assessment and penetration testing across web applications, APIs, and mobile platforms. Recognized in the Samsung and Packagist Halls of Fame for responsible security research.",
    },
    values: [
      "Transparent scope and deliverables before work begins",
      "Findings prioritized by business impact, not noise",
      "Confidential treatment of all client data and results",
    ],
    achievements: [
      "Hall of Fame — Samsung",
      "Hall of Fame — Packagist",
      "Certified Ethical Hacker (EC-Council)",
      "Cloud Security Practitioner (EC-Council)",
    ],
    credentials: [
      {
        title: "Certified Ethical Hacker (CEH)",
        issuer: "EC-Council",
        period: "Credential ID ECC6479380251",
        certNo: "ECC6479380251",
        file: "",
      },
      {
        title: "Cloud Security Practitioner",
        issuer: "EC-Council",
        period: "Credential ID 7562152",
        certNo: "7562152",
        file: "",
      },
      {
        title: "Ethical Hacking Essentials",
        issuer: "EC-Council",
        period: "Certificate No. 317377",
        certNo: "317377",
        file: "",
      },
      {
        title: "AWS Security Fundamentals (Second Edition)",
        issuer: "Amazon Web Services",
        period: "Completion certificate",
        certNo: "",
        file: "",
      },
      {
        title: "Cyber Crime Researcher Program",
        issuer: "WhiteHex Forensics",
        period: "Jan 2026 – Jun 2026",
        certNo: "WHF-2026-TR-002",
        file: "assets/certificates/whf-cyber-crime-researcher-2026.pdf",
      },
    ],
  },
  services: [
    {
      title: "Web application pentesting",
      description:
        "Manual and tool-assisted testing of web applications using Burp Suite, OWASP ZAP, and custom methodology—mapped to OWASP Top 10.",
      icon: "target",
    },
    {
      title: "API security testing",
      description:
        "REST and SOAP API assessments covering authentication, authorization, injection, and business-logic flaws.",
      icon: "shield",
    },
    {
      title: "Mobile application pentesting",
      description:
        "Android application security testing—static and dynamic analysis, insecure storage, and communication flaws.",
      icon: "mobile",
    },
    {
      title: "Vulnerability assessments",
      description:
        "Structured evaluation of applications and infrastructure with severity-ranked findings and clear remediation guidance.",
      icon: "check",
    },
    {
      title: "Secure SDLC & DevSecOps",
      description:
        "SAST/DAST integration into CI/CD, secure coding standards, and engineering-team enablement.",
      icon: "gear",
    },
    {
      title: "Security training & awareness",
      description:
        "OWASP Top 10 and AI security training for development teams, plus OSINT exposure analysis for your organization.",
      icon: "users",
    },
  ],
  engagements: {
    title: "Consulting work & independent engagements",
    intro:
      "Organizations we have worked with through this practice. Named clients appear with permission; other work is described by industry where confidentiality applies.",
    items: [
      {
        client: "TrendKosha",
        service: "Cybersecurity advisory during product build",
        sector: "Stock screening startup",
        summary:
          "Security guidance embedded in TrendKosha's build-out—secure application design, user data protection, API and cloud hygiene, and prioritised remediation advice for the founding engineering team.",
        year: "2024–2025",
      },
      {
        client: "WhiteHex Forensics",
        service: "Cyber Crime Researcher Program — practitioner training",
        sector: "Digital forensics & incident response",
        summary:
          "Selected for an intensive cyber crime research program covering digital forensics, incident investigation, and cyber law—foundations applied directly in client engagements.",
        year: "Jan–Jun 2026",
      },
      // Two reserved slots for upcoming engagements — fill in and uncomment:
      // {
      //   client: "…",
      //   service: "…",
      //   sector: "…",
      //   summary: "…",
      //   year: "…",
      // },
    ],
  },
  approach: {
    title: "How we work",
    steps: [
      {
        step: "01",
        title: "Discover",
        text: "We align on scope, stakeholders, systems in scope, and success criteria.",
      },
      {
        step: "02",
        title: "Deliver",
        text: "We execute assessments or testing with minimal disruption to your operations.",
      },
      {
        step: "03",
        title: "Document",
        text: "You receive executive and technical reporting with clear ownership of fixes.",
      },
      {
        step: "04",
        title: "Support",
        text: "Optional follow-on: retests, advisory hours, or program build-out as you grow.",
      },
    ],
  },
  testimonials: [
    {
      quote:
        "Harshita completed the Cyber Crime Researcher Program with distinction. She demonstrated a strong grasp of digital forensics methodologies, incident investigation, and cyber law—skills that directly translate to practitioner-level consultancy work.",
      name: "Himanshu Bhatt",
      title: "CEO & Founder",
      org: "WhiteHex Forensics",
      year: "2026",
    },
    {
      quote:
        "Harshita helped us weave security into TrendKosha while we were still building the product—clear, practical advice on protecting customer data and hardening our stock-screening platform without blocking the team’s momentum.",
      name: "Aman Sindhwani",
      title: "Co-founder",
      org: "TrendKosha",
      year: "2025",
    },
  ],
  blogs: {
    title: "Writing & research",
    intro: "Published articles on offensive security, AI, and open-source intelligence.",
    posts: [
      {
        title: "Mastering Android Pentesting: Taking Your Skills to the Next Level",
      },
      {
        title: "Understanding OSINT: Open Source Intelligence in Cybersecurity",
      },
      {
        title: "Getting Started with Android Penetration Testing: A Comprehensive Guide",
      },
      {
        title: "Navigating the Potential of AI: Factoring Fiction from Reality",
      },
    ],
  },
  contact: {
    lead: "Share your industry, rough timeline, and the services you are considering. We respond within one business day.",
    formPrompt: "How can we help your organization?",
  },
};
