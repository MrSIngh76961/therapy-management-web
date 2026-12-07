export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Occupational Therapy" | "Clinic Management" | "Patient Care" | "Product Updates";
  readTime: string;
  date: string;
  author: { name: string; role: string };
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "telehealth-occupational-therapy-guide",
    title: "How to Set Up a Hybrid & Telehealth Occupational Therapy Practice",
    excerpt:
      "A practical blueprint for structuring virtual sensory assessments, parent coaching sessions, and DPDPA-compliant documentation.",
    category: "Occupational Therapy",
    readTime: "6 min read",
    date: "Nov 18, 2026",
    author: { name: "Dr. Aisha Sharma", role: "Lead Pediatric OT" },
    content: [
      "Hybrid occupational therapy blends in-clinic sensory integration with structured parent-guided home sessions. When organized well, families stay consistent between visits and clinicians reclaim hours of weekly documentation time.",
      "Start by standardizing your intake and consent workflow. Before a first video session begins, caregivers should be able to review privacy terms, sign DPDPA consent from a single secure link, and complete baseline developmental questionnaires.",
      "During live sessions, use shared screen worksheets and structured observation notes. Immediately after the call, assign 1–2 bite-sized home exercises in the client portal so parents know exactly what to practice before the next check-in.",
    ],
  },
  {
    slug: "reducing-no-shows-automated-reminders",
    title: "Cutting Clinic No-Shows by 42% with Multi-Channel Reminders",
    excerpt:
      "Why gentle WhatsApp and email touchpoints 24 hours before appointments transform attendance and revenue predictability.",
    category: "Clinic Management",
    readTime: "4 min read",
    date: "Nov 10, 2026",
    author: { name: "Kavita Nair", role: "Clinic Operations Director" },
    content: [
      "Missed appointments create two problems at once: disrupted therapeutic momentum for clients and idle clinical hours for your team. Most cancellations happen not from lack of commitment, but from busy family schedules.",
      "Automated reminders sent 24 hours and 2 hours prior to a session give families an easy window to confirm or reschedule early—allowing waitlisted clients to fill open slots.",
      "Combining calendar buffers, clear rescheduling windows, and one-tap telehealth join links inside reminders eliminates friction for both therapists and families.",
    ],
  },
  {
    slug: "between-session-homework-outcomes",
    title: "Why Between-Session Care Plans Double Measurable Goal Progress",
    excerpt:
      "Turning clinical recommendations into simple, trackable weekly exercises that families actually enjoy completing.",
    category: "Patient Care",
    readTime: "5 min read",
    date: "Oct 29, 2026",
    author: { name: "Dr. Meera Subramanian", role: "Senior Occupational Therapist" },
    content: [
      "Therapy happens in 45-minute sessions, but real neural and behavioral change happens across the other 167 hours of the week. Paper handouts often get lost on the kitchen counter within two days.",
      "When exercises live inside a dedicated Client Portal with clear due dates, brief instructions, and a reflection box, completion rates rise dramatically and therapists start the next session with real context.",
    ],
  },
  {
    slug: "theraflow-gst-invoicing-dpdpa-update",
    title: "Product Update: Automated GST Split Invoicing & DPDPA Consent Vault",
    excerpt:
      "Introducing sequential tax invoice series, instant UPI receipts, and verifiable consent audit trails for Indian clinics.",
    category: "Product Updates",
    readTime: "3 min read",
    date: "Oct 15, 2026",
    author: { name: "TheraFlow Product Team", role: "Engineering & Compliance" },
    content: [
      "Managing clinic finances shouldn't require juggling spreadsheets alongside therapy notes. Our latest release automatically generates CGST/SGST tax invoices and payment receipts the moment a session is settled.",
      "Alongside billing automation, every clinic now gets a centralized DPDPA 2023 Consent Vault—allowing unregistered guests to review and grant consent via tokenized links before joining their first session.",
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "TheraFlow has transformed the way we manage our clinic. It saves us hours every week and keeps everything organized.",
    name: "Dr. Meera S.",
    role: "Occupational Therapist",
    rating: 5,
  },
  {
    quote:
      "A thoughtful, easy-to-use platform built for therapists. The client portal and progress tracking are especially powerful.",
    name: "James R.",
    role: "Clinic Owner",
    rating: 5,
  },
  {
    quote:
      "Finally, a system that understands the needs of occupational therapy practices. Our team and clients love it!",
    name: "Priya K.",
    role: "Senior Therapist",
    rating: 5,
  },
];

export const FAQS = [
  {
    category: "General",
    q: "Who is TheraFlow designed for?",
    a: "TheraFlow is purpose-built for occupational therapy clinics, pediatric & rehabilitation practices, independent therapists, and multi-disciplinary wellness centers.",
  },
  {
    category: "General",
    q: "Do clients need to create an account before their first session?",
    a: "No. Therapists can send a secure tokenized join link so first-time clients can review DPDPA consent and enter their video/audio consultation without friction. If they register later, all past records link automatically.",
  },
  {
    category: "Security & Privacy",
    q: "Is TheraFlow compliant with India's DPDP Act 2023?",
    a: "Yes. Every client interaction includes explicit consent tracking, purpose limitation, expiring signed URLs for documents, role-based access control, and one-click data export or deletion requests.",
  },
  {
    category: "Billing & Pricing",
    q: "Does TheraFlow support UPI payments and GST tax invoices?",
    a: "Yes. Clients can pay via UPI, cards, or net banking, and the platform automatically issues sequential payment receipts or CGST/SGST tax invoices with your clinic's GSTIN.",
  },
  {
    category: "Setup",
    q: "How long does it take to onboard a clinic?",
    a: "Most solo practitioners go live in under 10 minutes, and multi-therapist clinics complete team invites, service catalogs, and working hours in less than an afternoon.",
  },
];
