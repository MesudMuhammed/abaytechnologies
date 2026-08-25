export interface Industry {
  slug: string;
  name: string;          // "Hotels & Lodges"
  keyword: string;       // "hotel website design in Ethiopia"
  headline: string;
  intro: string;
  problems: string[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
}

export const industries: Industry[] = [
  {
    slug: "hotels",
    name: "Hotels & Lodges",
    keyword: "hotel website design in Ethiopia",
    headline: "Hotel Website Design in Ethiopia",
    intro:
      "Most Ethiopian hotels lose bookings to booking platforms that take a commission on every room. We build hotel websites that take direct reservations, show your rooms properly, and rank when travellers search for a place to stay in your city.",
    problems: [
      "Guests find you on a third-party site and you pay commission on every night booked",
      "No photo gallery or room detail, so visitors cannot judge value before enquiring",
      "Enquiries arrive by phone only and get lost when reception is busy",
      "Nothing in English and Amharic for both local and diaspora guests",
    ],
    deliverables: [
      "Direct booking or reservation-request flow that lands in your inbox and dashboard",
      "Room and suite pages with rates in Birr, photos, and amenity lists",
      "Local SEO so you appear for hotel searches in your city and sub-city",
      "Events, conference hall and restaurant sections for non-room revenue",
      "Google Business Profile setup and review prompts for arriving guests",
      "Fast loading on mobile data, which is how most guests will browse you",
    ],
    faqs: [
      { q: "Can the website take payments for bookings?", a: "Yes. We can integrate Telebirr, CBE Birr and card payments for deposits or full prepayment, or keep it as a request-to-book flow if you prefer to confirm by phone first." },
      { q: "Will it replace Booking.com?", a: "It reduces your dependence on it. Guests who already know your name will book direct and you keep the commission. Keep the platforms for discovery, use your site for repeat and direct guests." },
      { q: "How much does a hotel website cost?", a: "Hotel projects usually sit in our Growth tier from 14,999 Birr, depending on how many room types, languages and integrations you need. See the pricing page for the full breakdown." },
    ],
  },
  {
    slug: "import-export",
    name: "Import & Export",
    keyword: "import export website development in Addis Ababa",
    headline: "Import & Export Website Development in Addis Ababa",
    intro:
      "Foreign buyers judge an Ethiopian supplier in about ten seconds, and a weak website costs you the enquiry before you ever speak. We build trade websites that present your products, certifications and capacity the way international buyers expect.",
    problems: [
      "Buyers cannot verify that you are a real, licensed exporter",
      "No product specification sheets, so every enquiry starts from zero",
      "Enquiry forms that never reach the sales desk",
      "Site loads slowly from Europe, Asia or the Gulf",
    ],
    deliverables: [
      "Product and commodity pages with specifications, grades, packaging and MOQ",
      "Company profile, licences and certifications presented for buyer due diligence",
      "Structured RFQ form that routes straight to your sales team",
      "English-first copy written for international buyers",
      "Downloadable catalogue or spec sheet as a lead magnet",
      "Fast global load times and clean indexing for trade search terms",
    ],
    faqs: [
      { q: "Can you write the product descriptions?", a: "Yes. Copywriting is included. You give us the specifications and we turn them into pages buyers can act on." },
      { q: "Do you handle multiple languages?", a: "We build English first and can add Arabic, Chinese or Amharic versions where the buyer market justifies it." },
      { q: "Can buyers order online?", a: "For commodity trade we normally use an RFQ flow rather than a shopping cart, because pricing depends on volume and incoterms. Full e-commerce is available when it fits." },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing & Factories",
    keyword: "manufacturing website design in Ethiopia",
    headline: "Manufacturing Website Design in Ethiopia",
    intro:
      "Factories in Ethiopia win contracts on capacity, quality and reliability, but almost none of that is visible online. We build manufacturing websites that show what you produce, at what scale, and to what standard.",
    problems: [
      "Procurement teams cannot see your production capacity or quality standards",
      "No case studies proving you have delivered at scale before",
      "Distributors have no simple way to open an account with you",
      "Site is invisible for the product categories you actually make",
    ],
    deliverables: [
      "Production line and capacity pages with real numbers and photos",
      "Quality standards, certifications and compliance section",
      "Distributor and bulk-order enquiry flow separated from general contact",
      "Case studies of completed orders and long-term clients",
      "Category SEO for the products you manufacture",
      "Careers section, because factories hire continuously",
    ],
    faqs: [
      { q: "We sell only B2B. Do we need a website?", a: "Especially then. B2B buyers research quietly before they call. If a competitor looks more credible online, you never learn that you were in the running." },
      { q: "Can you photograph our factory?", a: "We can arrange production photography in Addis Ababa and advise on shots for other sites, or work with the photos you already have." },
      { q: "Can it connect to our ERP?", a: "Yes. We build ERP and CRM integrations so orders and enquiries flow into the systems you already run." },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    keyword: "real estate website design in Ethiopia",
    headline: "Real Estate Website Design in Ethiopia",
    intro:
      "Property buyers in Addis Ababa and the diaspora search online long before they visit a site office. We build real estate websites with proper listings, filters and enquiry capture so serious buyers reach your sales team.",
    problems: [
      "Listings live on Telegram and Facebook and disappear after a week",
      "Buyers abroad cannot see floor plans, payment terms or progress photos",
      "No way to filter by location, size, price or handover date",
      "Every enquiry lands in one inbox with no record of who followed up",
    ],
    deliverables: [
      "Searchable property listings with filters for area, size, price and status",
      "Unit and floor-plan pages with payment schedules in Birr and USD",
      "Construction progress galleries that reassure off-plan buyers",
      "Diaspora-focused enquiry flow with WhatsApp and international calling",
      "Lead capture that records source, so you know which listing sells",
      "Local SEO for apartments and property searches by sub-city",
    ],
    faqs: [
      { q: "Can we update listings ourselves?", a: "Yes. You get an admin area where your team adds, edits and marks units as sold without calling us." },
      { q: "Can you show prices in USD for diaspora buyers?", a: "Yes, we can show dual pricing and payment schedules for both local and diaspora buyers." },
      { q: "How fast can we launch?", a: "A listings site typically launches in three to five weeks depending on how many projects and units you have ready." },
    ],
  },
  {
    slug: "healthcare",
    name: "Clinics & Healthcare",
    keyword: "healthcare website design in Ethiopia",
    headline: "Clinic & Healthcare Website Design in Ethiopia",
    intro:
      "Patients choose a clinic based on trust, location and how easy it is to book. We build healthcare websites that show your doctors and services clearly and turn searches into booked appointments.",
    problems: [
      "Patients cannot find your opening hours, location or specialities",
      "No online appointment request, so reception handles everything by phone",
      "Doctor credentials are not visible, which is the main trust signal",
      "You do not appear when someone searches for your speciality nearby",
    ],
    deliverables: [
      "Service and speciality pages written in plain language",
      "Doctor profiles with qualifications, languages and availability",
      "Appointment request form with department routing",
      "Insurance, pricing and preparation information patients ask about",
      "Local SEO and Google Business Profile for nearby searches",
      "Accessible, fast pages that work on any phone",
    ],
    faqs: [
      { q: "Is patient data safe in a contact form?", a: "We keep forms to the minimum needed to schedule a call back and never collect clinical detail through the website. Sensitive information stays with your clinic." },
      { q: "Can patients book a specific doctor?", a: "Yes. Requests can be routed by department or by individual practitioner." },
      { q: "Do you work with pharmacies and labs?", a: "Yes, the same structure works for diagnostic labs, pharmacies and dental or eye clinics." },
    ],
  },
  {
    slug: "education",
    name: "Schools & Colleges",
    keyword: "school website design in Ethiopia",
    headline: "School & College Website Design in Ethiopia",
    intro:
      "Parents and students compare institutions online before they ever walk into an admissions office. We build education websites that answer the admission questions and capture applications year round.",
    problems: [
      "Admission requirements and fees are not published, so the phone never stops",
      "No online application, so enrolment depends on office hours",
      "Programme pages are thin and do not rank for course searches",
      "No place to publish results, calendars or announcements",
    ],
    deliverables: [
      "Programme and department pages with duration, requirements and fees",
      "Online application or enquiry form that feeds an admissions list",
      "Campus life galleries and student outcomes",
      "News, calendar and announcement area your staff can update",
      "SEO for course and programme searches in Ethiopia",
      "Fast mobile pages for students browsing on data",
    ],
    faqs: [
      { q: "Can staff post announcements without a developer?", a: "Yes. We set up an editor area so your admin team publishes news and calendar items directly." },
      { q: "Can students apply and pay online?", a: "Applications, yes. Payment of registration fees through Telebirr or CBE Birr can be added when you want it." },
      { q: "Do you build student portals?", a: "We build result and portal systems as a separate phase, usually after the public site is live." },
    ],
  },
  {
    slug: "construction",
    name: "Construction & Engineering",
    keyword: "construction company website design in Ethiopia",
    headline: "Construction Company Website Design in Ethiopia",
    intro:
      "Contracts go to firms that look capable. We build construction and engineering websites that present your completed projects, licences and team so clients and tender committees take you seriously.",
    problems: [
      "Completed projects exist only in a folder of phone photos",
      "Grade, licences and registration are not shown anywhere",
      "No clear way for a client to request a quotation or site visit",
      "Nothing that helps during a tender or prequalification review",
    ],
    deliverables: [
      "Project portfolio with scope, client, value range and completion date",
      "Company profile, grade, licences and equipment list",
      "Services broken down by building, road, finishing or consultancy",
      "Quotation and site-visit request forms",
      "Downloadable company profile PDF for tenders",
      "Careers page for engineers, foremen and site staff",
    ],
    faqs: [
      { q: "We are a small contractor. Is this worth it?", a: "Yes. A credible site is often the difference between being shortlisted and being ignored, and our Starter tier begins at 4,999 Birr." },
      { q: "Can you produce the company profile PDF too?", a: "Yes. Copywriting and design of a downloadable profile can be part of the project." },
      { q: "How long does it take?", a: "Most construction sites launch in two to four weeks once we have your project photos and details." },
    ],
  },
  {
    slug: "coffee-agriculture",
    name: "Coffee & Agriculture",
    keyword: "coffee exporter website design in Ethiopia",
    headline: "Coffee & Agriculture Website Design in Ethiopia",
    intro:
      "Ethiopian coffee and agricultural products sell on origin, traceability and consistency. We build websites that tell that story to roasters and importers who are deciding whether to send you a sample request.",
    problems: [
      "Origin, altitude, process and cupping notes are missing",
      "No traceability story, which is what specialty buyers pay for",
      "Sample requests come through personal social accounts",
      "Site does not appear for origin and grade searches",
    ],
    deliverables: [
      "Lot and origin pages with region, altitude, variety, process and cup profile",
      "Farm, washing station and cooperative story with photography",
      "Sample request and export enquiry forms",
      "Certification and traceability documentation section",
      "English copy aimed at roasters and importers abroad",
      "Fast global loading and clean indexing for origin searches",
    ],
    faqs: [
      { q: "Can buyers request samples through the site?", a: "Yes. A structured sample request captures the lot, quantity and shipping details your export team needs." },
      { q: "Do you cover other agricultural exports?", a: "Yes. The same approach works for sesame, pulses, spices, honey, cut flowers and horticulture." },
      { q: "Can you help with the photography?", a: "We can arrange or direct farm and station photography, which matters more here than in almost any other sector." },
    ],
  },
];

export const industryBySlug = (slug?: string) =>
  industries.find((i) => i.slug === slug);
