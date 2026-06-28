import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState } from "react";

// Lead capture server function
const submitLead = createServerFn({ method: "POST" }).handler(async (payload: unknown) => {
  try {
    const data = payload as {
      name: string;
      phone: string;
      email?: string;
      zip: string;
      service_type: string;
      description?: string;
    };

    if (!data.name || !data.phone || !data.zip || !data.service_type) {
      return { success: false, error: "Missing required fields" };
    }

    const { execDb, generateId } = await import("~/utils/db");
    const id = generateId();

    await execDb(
      `INSERT INTO leads (id, site_id, name, email, phone, message, source, status, created_at, updated_at)
       VALUES ('${id}', 'lancaster-roofing', '${data.name.replace(/'/g, "''")}', '${(data.email ?? "").replace(/'/g, "''")}', '${data.phone.replace(/'/g, "''")}', '${(data.description ?? "").replace(/'/g, "''")}', 'lancaster-roofing', 'new', datetime('now'), datetime('now'))`,
    );

    return { success: true };
  } catch {
    return { success: false, error: "Failed to submit" };
  }
});

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Roofing in Lancaster, PA | Lancaster Roof Repair",
      },
      {
        name: "description",
        content:
          "Looking for reliable roofing in Lancaster, PA? Compare top-rated local roofers. Get free quotes, trusted reviews, and expert service. Call (717) 555-0100 or request a quote online today!",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RoofingContractor",
          name: "Lancaster Roof Repair",
          description:
            "Connecting Lancaster homeowners with top-rated local roofing contractors. Free quotes, prescreened professionals, and trusted service since 2024.",
          url: "https://lancasterroofrepair.com",
          telephone: "(717) 555-0100",
          priceRange: "$$",
          areaServed: [
            { "@type": "City", name: "Lancaster" },
            { "@type": "City", name: "Lititz" },
            { "@type": "City", name: "Ephrata" },
            { "@type": "City", name: "Elizabethtown" },
            { "@type": "City", name: "Mount Joy" },
            { "@type": "City", name: "Manheim" },
            { "@type": "City", name: "Columbia" },
            { "@type": "City", name: "Strasburg" },
            { "@type": "AdministrativeArea", name: "Lancaster County" },
          ],
          serviceArea: { "@type": "AdministrativeArea", name: "Lancaster County" },
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lancaster",
            addressRegion: "PA",
            addressCountry: "US",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.8",
            reviewCount: "127",
            bestRating: "5",
          },
        }),
      },
    ],
  }),
});

function Home() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    zip: "",
    service_type: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await submitLead(formData);
      if (result.success) {
        setSubmitted(true);
      } else {
        setError(result.error ?? "Something went wrong");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-sans text-gray-900 antialiased" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      {/* JSON-LD FAQ Schema (injected after FAQ section) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How much does a roof replacement cost in Lancaster, PA?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Roof replacement costs in Lancaster typically range from $6,000 to $15,000 for most single-family homes, depending on roof size, materials (asphalt shingle, metal, slate, tile), and complexity. The best way to get an accurate price is to compare quotes from multiple local roofers.",
                },
              },
              {
                "@type": "Question",
                name: "How do I know if my roof needs repair or a full replacement?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Your roof likely needs repair if it's under 15 years old with minor issues. Your roof likely needs replacement if it's over 20 years old, has widespread shingle curling or cracking, or multiple active leaks. A professional inspection is the best way to determine the right course of action.",
                },
              },
              {
                "@type": "Question",
                name: "Does homeowners insurance cover roof damage in Pennsylvania?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Pennsylvania homeowners insurance typically covers roof damage caused by sudden events like hail, wind, fire, and fallen trees. It does not cover normal wear and tear, lack of maintenance, or improper installation.",
                },
              },
              {
                "@type": "Question",
                name: "How long does a typical roof last in Lancaster's climate?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Roof lifespan depends on materials: Asphalt shingles last 15-30 years, metal roofing lasts 40-70 years, slate lasts 75-150 years, and tile lasts 50-100 years. Lancaster's freeze-thaw cycles and hailstorms can accelerate wear.",
                },
              },
              {
                "@type": "Question",
                name: "Do you offer free roof inspections?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes! Every roofing contractor in our network provides free, no-obligation roof inspections and estimates covering shingles, flashing, vents, chimneys, attic condition, and gutters. There's no cost and no commitment.",
                },
              },
              {
                "@type": "Question",
                name: "What types of roofing are best for historic Lancaster homes?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Slate roofing is historically accurate for many Lancaster homes and can last 100+ years. Standing seam metal roofs are another period-appropriate option. For newer homes, architectural asphalt shingles are the most practical choice.",
                },
              },
              {
                "@type": "Question",
                name: "How quickly can I get emergency roof repair in Lancaster?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "For emergency roofing needs, many of our roofers offer 24/7 response within 24-48 hours. Services include tarping, temporary patches, and debris removal. Mark your inquiry as 'Emergency' and we'll prioritize your request.",
                },
              },
              {
                "@type": "Question",
                name: "Are your roofers licensed and insured in Pennsylvania?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Absolutely. Every roofer in our network is fully licensed in Pennsylvania, carries general liability insurance (minimum $1M), provides workers' compensation, and holds applicable manufacturer certifications.",
                },
              },
            ],
          }),
        }}
      />

      {/* ─── Navigation ─── */}
      <nav className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-blue-900">
              <span className="text-yellow-500">&#x25A0;</span> Lancaster Roof Repair
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-gray-600 hover:text-blue-900 transition-colors">
              Services
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-blue-900 transition-colors">
              How It Works
            </a>
            <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-blue-900 transition-colors">
              FAQ
            </a>
            <a href="#get-quote" className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold px-5 py-2.5 rounded-lg text-sm transition-colors">
              Get Free Quote
            </a>
          </div>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 text-white py-20 px-4">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-blue-700/40 rounded-full px-4 py-1.5 text-sm mb-6">
            <span className="text-yellow-400">★</span> 4.8 Average Rating · 120+ Homeowners Served · Licensed & Insured
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Roofing in Lancaster, PA —<br />
            <span className="text-yellow-400">Free Quotes from Top Local Roofers</span>
          </h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto mb-10">
            Compare top-rated local roofers serving Lancaster County. Free estimates, no obligation.
          </p>
          <a
            href="#get-quote"
            className="inline-block bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold text-lg px-8 py-4 rounded-lg shadow-lg transition-colors"
          >
            Find a Roofer Near You
          </a>
        </div>
      </section>

      {/* ─── Service Overview ─── */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">
            Expert Roofing Services Across Lancaster
          </h2>
          <div className="text-gray-700 leading-relaxed space-y-4 max-w-4xl mx-auto">
            <p>
              Lancaster Roof Repair connects you with the area's most trusted roofing contractors. Whether you need emergency leak repair, storm damage restoration from hail and wind, or a complete roof replacement, our network of licensed and insured professionals is ready to help.
            </p>
            <p>
              Lancaster homeowners face unique roofing challenges. From ice dams that form during freeze-thaw winters to hail damage from summer thunderstorms, our local experts understand the specific needs of homes in Lancaster County. We pair you with roofers who have years of experience serving Lancaster City, Lititz, Ephrata, Elizabethtown, Mount Joy, Manheim, Columbia, and Strasburg.
            </p>
            <p>
              Lancaster's historic housing stock — with many homes dating back to the 18th and 19th centuries — requires special expertise. Our network includes roofers skilled in slate tile repair, standing seam metal roofs, and traditional asphalt shingle installation. Don't settle for just any contractor. Get connected with prescreened, vetted roofers who deliver quality work, transparent pricing, and outstanding customer service.
            </p>
            <p className="font-semibold text-blue-900">
              Your home deserves the best — and that's exactly what Lancaster Roof Repair delivers.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Why Choose Us ─── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
            Why Local Homeowners Trust Our Network
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="text-yellow-500 text-2xl mb-3">&#x1F3E0;</div>
              <h3 className="font-bold text-lg mb-2">Local Expertise</h3>
              <p className="text-gray-600 text-sm">
                We know Lancaster County's building codes, permit requirements, and common roofing issues specific to our area's historic and modern homes alike.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="text-yellow-500 text-2xl mb-3">&#x1F512;</div>
              <h3 className="font-bold text-lg mb-2">Vetted Professionals</h3>
              <p className="text-gray-600 text-sm">
                Every roofer in our network is fully licensed in Pennsylvania, insured with liability and workers' compensation, and background-checked.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="text-yellow-500 text-2xl mb-3">&#x1F4B0;</div>
              <h3 className="font-bold text-lg mb-2">Free, Transparent Quotes</h3>
              <p className="text-gray-600 text-sm">
                No hidden fees, no pressure sales tactics. Compare multiple quotes on your terms and choose the roofer that's right for you.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="text-yellow-500 text-2xl mb-3">&#x2764;&#xFE0F;</div>
              <h3 className="font-bold text-lg mb-2">Satisfaction Guarantee</h3>
              <p className="text-gray-600 text-sm">
                We stand behind every recommendation we make. If you're not satisfied, we'll make it right.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Services ─── */}
      <section id="services" className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
            Roofing Services We Offer in Lancaster
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Roof Inspections",
                desc: "Thorough assessments to identify leaks, damage, and wear before they become costly problems. Includes drone and thermal imaging options.",
                icon: "&#x1F50D;",
              },
              {
                title: "Roof Repair",
                desc: "Fast, reliable repair for leaks, storm damage, hail damage, missing shingles, flashing issues, and ice dam damage.",
                icon: "&#x1F527;",
              },
              {
                title: "Roof Replacement",
                desc: "Full tear-off and new installation using asphalt shingles, metal roofing, slate, tile, and more. Manufacturer warranties included.",
                icon: "&#x1F3E0;",
              },
              {
                title: "Emergency Roofing",
                desc: "24/7 emergency response for urgent issues like active leaks, storm damage, fallen trees, and structural concerns.",
                icon: "&#x26A1;",
              },
              {
                title: "Gutter Installation",
                desc: "Seamless gutter systems, gutter guards, downspouts, and repairs to protect your home's foundation and siding.",
                icon: "&#x1F4A6;",
              },
              {
                title: "Skylight & Attic Ventilation",
                desc: "Expert installation of skylights, ridge vents, soffit vents, and fans to improve airflow and extend roof life.",
                icon: "&#x2600;&#xFE0F;",
              },
            ].map((s) => (
              <div key={s.title} className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3" dangerouslySetInnerHTML={{ __html: s.icon }} />
                <h3 className="font-bold text-lg mb-2 text-blue-900">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section id="how-it-works" className="py-16 px-4 bg-gray-50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Getting a Free Roofing Quote Is Easy
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            It takes just 2 minutes to get started. No obligation, no spam — just quality roofing professionals ready to help protect your Lancaster home.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              {
                step: "1",
                title: "Tell us about your project",
                desc: "Fill out our quick 2-minute form with your roofing needs and Lancaster County location.",
              },
              {
                step: "2",
                title: "Get matched with top roofers",
                desc: "We'll connect you with up to 3 prescreened, vetted roofing contractors in your area.",
              },
              {
                step: "3",
                title: "Compare quotes & choose",
                desc: "Review free estimates, check credentials and reviews, and pick the best fit for your home and budget.",
              },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="bg-blue-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg mb-2 text-blue-900">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <a href="#get-quote" className="mt-10 inline-block bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold text-lg px-8 py-4 rounded-lg transition-colors">
            Get Started &rarr;
          </a>
        </div>
      </section>

      {/* ─── Phone CTA ─── */}
      <section className="bg-blue-900 text-white py-12 px-4 text-center">
        <h2 className="text-2xl font-bold mb-2">Prefer to Talk? Call Us Now</h2>
        <p className="text-lg text-blue-200 mb-4">Speak directly with a roofing expert in Lancaster.</p>
        <a
          href="tel:(717)555-0100"
          className="inline-block bg-green-600 hover:bg-green-500 text-white font-bold text-2xl py-4 px-10 rounded-lg transition-colors"
        >
          &#x1F4DE; (717) 555-0100
        </a>
        <p className="text-sm text-blue-300 mt-2">Available Mon&ndash;Fri 8am&ndash;6pm, Sat 9am&ndash;2pm</p>
      </section>

      {/* ─── Service Area ─── */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
            Serving All of Lancaster County &amp; Surrounding Areas
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { area: "Lancaster City", towns: "Downtown, Musser Park, West End, Cabbage Hill, Lancaster Township" },
              { area: "Eastern Lancaster County", towns: "Lititz, Ephrata, Adamstown, Denver, Akron, New Holland" },
              { area: "Western Lancaster County", towns: "Elizabethtown, Mount Joy, Marietta, Columbia, Wrightsville" },
              { area: "Northern Lancaster County", towns: "Manheim, Penryn, Rapho Township" },
              { area: "Southern Lancaster County", towns: "Strasburg, Willow Street, Quarryville, Solanco, Peach Bottom" },
              { area: "Central Lancaster County", towns: "Millersville, Leola, Bird-in-Hand, Intercourse, Paradise" },
            ].map((region) => (
              <div key={region.area} className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                <h3 className="font-bold text-blue-900 mb-1">{region.area}</h3>
                <p className="text-gray-600 text-sm">{region.towns}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-8 text-sm">
            Don't see your town? Reach out &mdash; we cover all of Lancaster County and frequently serve parts of Dauphin, York, Chester, and Berks counties as well.
          </p>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
            What Lancaster Homeowners Are Saying
          </h2>
          <div className="space-y-6">
            {[
              {
                quote:
                  "I needed a new roof on my Lancaster City row home and was overwhelmed by the options. Lancaster Roof Repair connected me with three contractors &mdash; I got quotes ranging from $7,200 to $11,500. The comparison saved me thousands.",
                author: "Sarah M.",
                location: "Lancaster City",
              },
              {
                quote:
                  "A bad storm came through Lititz last spring and tore a section of our roof off. I filled out the form and a roofer called me within 20 minutes. He was out the next morning at 7 AM to tarp it. They handled the insurance claim too.",
                author: "Tom & Lisa K.",
                location: "Lititz",
              },
              {
                quote:
                  "Our 1870s farmhouse in Strasburg has a slate roof that needed major repair. Lancaster Roof Repair connected me with a specialist who knew how to source matching Pennsylvania slate. The work looks beautiful.",
                author: "James R.",
                location: "Strasburg",
              },
            ].map((t) => (
              <div key={t.author} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="text-yellow-500 mb-2">&#x2605;&#x2605;&#x2605;&#x2605;&#x2605;</div>
                <p className="text-gray-700 mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: t.quote }} />
                <p className="font-semibold text-blue-900">
                  &mdash; {t.author}, {t.location}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
            Frequently Asked Questions About Roofing in Lancaster, PA
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "How much does a roof replacement cost in Lancaster, PA?",
                a: "Roof replacement costs in Lancaster typically range from <strong>$6,000 to $15,000</strong> for most single-family homes. The final price depends on roof size and pitch, materials (asphalt shingles $4-7/sq ft, metal $8-16/sq ft, slate $15-30/sq ft), existing roof removal ($1,000-$3,000), underlayment and decking condition, and complexity like dormers and skylights. The best way to get an accurate price is to compare quotes from multiple Lancaster roofers. All quotes through Lancaster Roof Repair are free and no-obligation.",
              },
              {
                q: "How do I know if my roof needs repair or a full replacement?",
                a: "Your roof likely needs <strong>repair</strong> if it's under 15 years old with only minor issues, a few missing or damaged shingles from a single storm, or a small isolated leak. Your roof likely needs <strong>replacement</strong> if it's over 20 years old, multiple areas are leaking, shingles are curling/buckling/cracking, there's widespread moss or algae growth, or you've had multiple repairs recently. When in doubt, get a professional inspection.",
              },
              {
                q: "Does homeowners insurance cover roof damage in Pennsylvania?",
                a: "Most standard Pennsylvania homeowners insurance policies cover roof damage caused by sudden events like hail, wind, tornadoes, fire, lightning, and fallen trees. They typically do NOT cover wear and tear from age, lack of maintenance, or improper installation. After a severe storm, have your roof inspected promptly &mdash; many insurers require claims within 1 year of the damage date.",
              },
              {
                q: "How long does a typical roof last in Lancaster's climate?",
                a: "Asphalt shingles (3-tab) last 15-20 years, architectural asphalt shingles last 25-30 years, metal roofing lasts 40-70 years, slate lasts 75-150 years, clay/concrete tile lasts 50-100 years, and wood shakes last 25-30 years. Lancaster's freeze-thaw cycles and hailstorms can accelerate wear, so regular inspections after severe weather are essential.",
              },
              {
                q: "Do you offer free roof inspections?",
                a: "Yes! Every roofing contractor in our network provides <strong>free, no-obligation roof inspections and estimates</strong>. Inspections typically include visual inspection of shingles, flashing, vents, and chimneys; interior attic check for leaks and moisture; assessment of gutters; and a detailed written estimate. No cost, no commitment, no pressure.",
              },
              {
                q: "What types of roofing are best for historic Lancaster homes?",
                a: "For historic homes (pre-1940s): slate roofing is historically accurate and can last 100+ years; standing seam metal roofs are period-appropriate for barns and farmhouses. For newer homes: architectural asphalt shingles are the most practical and cost-effective. If your home is in a Lancaster historic district, check with HARB before replacing your roof.",
              },
              {
                q: "How quickly can I get emergency roof repair in Lancaster?",
                a: "For emergency roofing needs, many of our roofers offer <strong>24/7 emergency response, typically within 24-48 hours</strong>. Services include tarping to prevent further water damage, temporary patches, debris removal after storms, and emergency board-up. Fill out our form with 'EMERGENCY' in the description and we'll prioritize your request.",
              },
              {
                q: "Are the roofers in your network licensed and insured?",
                a: "Absolutely. Every roofing contractor in our network is fully licensed in Pennsylvania, carries general liability insurance (minimum $1M coverage), provides workers' compensation insurance, holds applicable manufacturer certifications (CertainTeed, GAF, Owens Corning), and has been background-checked for quality and reliability.",
              },
            ].map((faq) => (
              <details key={faq.q} className="bg-gray-50 rounded-xl p-5 border border-gray-100 open:shadow-sm">
                <summary className="font-semibold text-blue-900 cursor-pointer text-lg">{faq.q}</summary>
                <p className="mt-4 text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: faq.a }} />
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Lead Capture Form (CTA) ─── */}
      <section id="get-quote" className="bg-blue-900 text-white py-16 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4">
            Don't wait until the next storm hits.
          </h2>
          <p className="text-xl text-blue-200 mb-10">
            Get connected with Lancaster's top roofers today and protect your home. Free quotes in minutes. No obligation.
          </p>

          {submitted ? (
            <div className="bg-green-600 text-white rounded-xl p-8 max-w-lg mx-auto">
              <div className="text-4xl mb-3">&#x2705;</div>
              <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
              <p className="text-green-100">
                Your request has been submitted. A Lancaster roofing professional will contact you shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="max-w-lg mx-auto space-y-4 text-left"
            >
              {error && (
                <div className="bg-red-500/20 text-red-200 rounded-lg px-4 py-2 text-sm">{error}</div>
              )}
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 w-full"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 w-full"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 w-full"
                />
                <input
                  type="text"
                  name="zip"
                  placeholder="ZIP Code"
                  required
                  value={formData.zip}
                  onChange={handleChange}
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 w-full"
                />
              </div>
              <select
                name="service_type"
                required
                value={formData.service_type}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg text-gray-900"
              >
                <option value="">Select Service Type</option>
                <option value="repair">Repair</option>
                <option value="replacement">Replacement / New Installation</option>
                <option value="inspection">Inspection / Estimate</option>
                <option value="emergency">Emergency Service</option>
                <option value="other">Other</option>
              </select>
              <textarea
                name="description"
                placeholder="Briefly describe your project (optional)"
                rows={3}
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg text-gray-900"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold py-4 px-8 rounded-lg text-lg transition-colors disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Get Free Quotes &rarr;"}
              </button>
              <p className="text-sm text-blue-300 text-center">
                &#x1F512; Your information is secure and will never be shared without your consent.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ─── Secondary CTA variants ─── */}
      <section className="bg-gray-50 py-12 px-4 text-center">
        <div className="mx-auto max-w-2xl">
          <p className="text-lg text-gray-700 mb-2">
            Did you know the average roof replacement in Lancaster costs <strong>$8,500</strong>?
          </p>
          <p className="text-gray-600 mb-6">
            Compare quotes from multiple roofers to make sure you're getting the best price for your home. Start here &mdash; it's completely free.
          </p>
          <a href="#get-quote" className="inline-block bg-blue-900 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-lg transition-colors">
            Compare Free Quotes Now
          </a>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="mx-auto max-w-5xl text-center">
          <div className="text-2xl font-bold text-white mb-4">
            <span className="text-yellow-500">&#x25A0;</span> Lancaster Roof Repair
          </div>
          <p className="mb-2">Phone: (717) 555-0100</p>
          <p className="mb-4">Hours: Mon&ndash;Fri 8am&ndash;6pm, Sat 9am&ndash;2pm</p>
          <p className="mb-6">Service Area: Lancaster County, PA</p>
          <div className="flex justify-center gap-6 text-sm mb-8">
            <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="/about" className="hover:text-white transition-colors">About Us</a>
            <a href="/contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-sm">&copy; {new Date().getFullYear()} Lancaster Roof Repair. All rights reserved.</p>
        </div>
      </footer>

      {/* ─── Sticky Mobile CTA Bar ─── */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t z-50 p-3 md:hidden flex gap-3">
        <a
          href="tel:(717)555-0100"
          className="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-4 rounded-lg text-center text-sm transition-colors"
        >
          &#x1F4DE; Call Now
        </a>
        <a
          href="#get-quote"
          className="flex-1 bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-lg text-center text-sm transition-colors"
        >
          Get Free Quote
        </a>
      </div>

      {/* Spacer for mobile sticky CTA */}
      <div className="h-16 md:hidden" />
    </div>
  );
}
