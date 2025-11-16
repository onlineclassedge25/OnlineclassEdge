import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// OnlineClassEdge - Single-file React app (Tailwind CSS assumed)
// Fonts: Inter / Poppins / Montserrat (load in hosting template)

const coursesData = [
  {
    id: "9",
    title: "Class 9 — Maths & Science",
    overview: "Concept-first classes with real examples, periodic tests and doubt-solving.",
    topics: ["Number system", "Algebra basics", "Physics fundamentals", "Biology basics"],
    duration: "As per planner ",
  },
  {
    id: "10",
    title: "Class 10 — Boards Special Program",
    overview: "Board-focused syllabus coverage, solved papers, chapter-wise tests.",
    topics: ["Complete NCERT coverage", "Board pattern mock tests", "Exam strategy"],
    duration: "As per planner",
  },
  {
    id: "11",
    title: "Class 11 — PCM / PCB + Foundation",
    overview: "Strong fundamentals for Boards and foundation for JEE/NEET.",
    topics: ["Mechanics", "Organic basics", "Mathematical tools"],
    duration: "12 months",
  },
  {
    id: "12",
    title: "Class 12 — Boards Crash + Competitive Foundation",
    overview: "Board crash + topic-wise JEE/NEET consolidation.",
    topics: ["Revision modules", "Board revision tests", "Advanced problem sets"],
    duration: "6 months (crash)",
  },
];

const faculty = [
  {
    name: "Er. Vinay kumar sir",
    photo: "https://via.placeholder.com/240",
    degree: "NIT Raipur - B.Tech",
    specialization: "Maths and Science",
    exp: "3 years",
  },
  {
    name: "Ms. ",
    photo: "https://via.placeholder.com/240",
    degree: "NIT Trichy - B.Tech",
    specialization: "Chemistry (Organic & Physical)",
    exp: "3 years",
  },
  {
    name: "Mr. Sandeep Kumar",
    photo: "https://via.placeholder.com/240",
    degree: "IIT Kharagpur - B.Tech",
    specialization: "Mathematics (Calculus & Algebra)",
    exp: "3 years",
  },
];

function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold">OC</div>
          <div>
            <h1 className="text-lg font-semibold">OnlineClassEdge</h1>
            <p className="text-xs text-gray-600">Excel in Boards • Build JEE/NEET Foundation</p>
          </div>
        </Link>

        <nav className="hidden md:flex gap-4 items-center">
          <Link to="/courses" className="text-gray-700 hover:text-blue-600">Courses</Link>
          <Link to="/faculty" className="text-gray-700 hover:text-blue-600">Faculty</Link>
          <Link to="/reviews" className="text-gray-700 hover:text-blue-600">Reviews</Link>
          <Link to="/blog" className="text-gray-700 hover:text-blue-600">Blog</Link>
          <Link to="/contact" className="bg-orange-500 text-white px-4 py-2 rounded-md">Book Free Demo</Link>
        </nav>

        <div className="md:hidden">
          <Link to="/contact" className="bg-orange-500 text-white px-3 py-2 rounded-md text-sm">Demo</Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900">Excel in Boards. Build Strong Foundation for JEE & NEET.</h2>
          <p className="mt-3 text-gray-700">Top-Qualified IIT/NIT Educators • Live Classes • Personalized Mentorship</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contact" className="bg-blue-600 text-white px-5 py-3 rounded-md">Join Free Demo Class</Link>
            <a href="#counsellor" className="border border-blue-600 text-blue-600 px-5 py-3 rounded-md">Talk to Academic Counsellor</a>
            <a href="#brochure" className="text-sm underline text-gray-700 self-center">Download Brochure</a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">Live Classes</h4>
              <p className="text-xs text-gray-500">Interactive sessions & doubt clearing</p>
            </div>
            <div className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">Notes & Tests</h4>
              <p className="text-xs text-gray-500">Downloadable notes and weekly tests</p>
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white border rounded p-6 shadow-md">
            <h3 className="font-bold">Request Free Demo</h3>
            <p className="text-sm text-gray-600 mt-2">Try a live class with our top teachers.</p>
            <form className="mt-4 grid gap-3">
              <input className="border p-2 rounded" placeholder="Full name" />
              <input className="border p-2 rounded" placeholder="Phone" />
              <select className="border p-2 rounded">
                <option>Class 9</option>
                <option>Class 10</option>
                <option>Class 11</option>
                <option>Class 12</option>
              </select>
              <div className="flex gap-2">
                <button className="bg-blue-600 text-white px-4 py-2 rounded">Book Demo</button>
                <button className="border px-4 py-2 rounded">Talk to Counsellor</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    "Live interactive classes",
    "Recorded sessions & notes",
    "Regular mock tests & analytics",
    "Doubt-solving batches",
    "Parent progress reports",
  ];
  return (
    <section className="container mx-auto px-4 py-12">
      <h3 className="text-2xl font-bold">Why OnlineClassEdge?</h3>
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <div key={i} className="p-4 bg-white rounded shadow-sm">
            <h4 className="font-semibold">{f}</h4>
            <p className="text-xs text-gray-500 mt-2">High-quality delivery with measurable outcomes.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Courses() {
  return (
    <section className="container mx-auto px-4 py-12" id="courses">
      <h3 className="text-2xl font-bold">Our Courses</h3>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {coursesData.map((c) => (
          <div key={c.id} className="p-6 bg-white rounded shadow-sm">
            <h4 className="text-xl font-semibold">{c.title}</h4>
            <p className="mt-2 text-gray-600">{c.overview}</p>
            <div className="mt-3">
              <strong>Topics covered:</strong>
              <ul className="list-disc ml-6 mt-1 text-sm text-gray-700">
                {c.topics.map((t, idx) => (
                  <li key={idx}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-gray-600">Duration: {c.duration}</span>
              <div className="flex gap-2">
                <Link to="/contact" className="text-sm px-3 py-2 border rounded">Demo Class</Link>
                <button className="bg-orange-500 text-white px-3 py-2 rounded">Enroll Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h4 className="text-lg font-semibold">Special Programs</h4>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded shadow-sm">
            <h5>Olympiad Training</h5>
            <p className="text-xs text-gray-500">Problem solving & advanced thinking</p>
          </div>
          <div className="p-4 bg-white rounded shadow-sm">
            <h5>NTSE Preparation</h5>
            <p className="text-xs text-gray-500">Scholarship-focused coaching</p>
          </div>
          <div className="p-4 bg-white rounded shadow-sm">
            <h5>Test Series & Doubt Batches</h5>
            <p className="text-xs text-gray-500">Weekly mocks and live doubt sessions</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FacultyPage() {
  return (
    <section className="container mx-auto px-4 py-12">
      <h3 className="text-2xl font-bold">Learn from India's Best Teachers</h3>
      <p className="text-gray-600 mt-2">Experienced faculty from IITs & NITs — focused on concept clarity and results.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {faculty.map((f, i) => (
          <div key={i} className="bg-white rounded shadow-sm p-4 text-center">
            <img src={f.photo} alt={f.name} className="mx-auto w-36 h-36 rounded-full object-cover" />
            <h4 className="mt-3 font-semibold">{f.name}</h4>
            <p className="text-sm text-gray-500">{f.degree}</p>
            <p className="text-sm mt-2">{f.specialization}</p>
            <p className="text-xs text-gray-400 mt-1">{f.exp} experience</p>
            <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">View Profile</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="container mx-auto px-4 py-12">
      <h3 className="text-2xl font-bold">Success Stories & Testimonials</h3>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="p-4 bg-white rounded shadow-sm">
          <h4 className="font-semibold">Student Video Testimonials</h4>
          <div className="mt-3">(Embed YouTube videos or upload student success reels here)</div>
        </div>

        <div className="p-4 bg-white rounded shadow-sm">
          <h4 className="font-semibold">Parent Testimonials</h4>
          <p className="text-sm text-gray-600 mt-2">"My child's scores improved from 72% to 88% within a year."</p>
        </div>
      </div>

      <div className="mt-8">
        <h4 className="font-semibold">Written Reviews</h4>
        <div className="mt-4 space-y-3">
          <blockquote className="p-3 bg-white rounded shadow-sm">"Well-structured lessons and excellent doubt support." — Riya, Class 12</blockquote>
          <blockquote className="p-3 bg-white rounded shadow-sm">"Teachers explain concepts like a story — easy to remember." — Amit, Parent</blockquote>
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow-sm text-center">
          <h2 className="text-3xl font-bold">150+</h2>
          <p className="text-sm text-gray-600">Top scorers mentored</p>
        </div>
        <div className="p-4 bg-white rounded shadow-sm text-center">
          <h2 className="text-3xl font-bold">10K+</h2>
          <p className="text-sm text-gray-600">Students trained</p>
        </div>
        <div className="p-4 bg-white rounded shadow-sm text-center">
          <h2 className="text-3xl font-bold">8 yrs</h2>
          <p className="text-sm text-gray-600">Average teaching experience across faculty</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="container mx-auto px-4 py-12">
      <h3 className="text-2xl font-bold">Get in Touch / Book Free Demo</h3>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-white rounded shadow-sm">
          <form className="grid gap-3">
            <input className="border p-2 rounded" placeholder="Full name" />
            <select className="border p-2 rounded">
              <option>Class 9</option>
              <option>Class 10</option>
              <option>Class 11</option>
              <option>Class 12</option>
            </select>
            <input className="border p-2 rounded" placeholder="Phone number" />
            <input className="border p-2 rounded" placeholder="Email" />
            <input className="border p-2 rounded" placeholder="City" />
            <select className="border p-2 rounded">
              <option>Enquiry: Demo Class</option>
              <option>Enquiry: Counselling</option>
              <option>Enquiry: Enrolment</option>
              <option>Enquiry: Test Series</option>
            </select>
            <div className="flex gap-2">
              <button className="bg-blue-600 text-white px-4 py-2 rounded">Request a Callback</button>
              <button className="bg-orange-500 text-white px-4 py-2 rounded">Book Free Demo</button>
            </div>
          </form>
        </div>

        <div className="p-6 bg-white rounded shadow-sm">
          <h4 className="font-semibold">Contact Details</h4>
          <p className="text-sm text-gray-600 mt-2">Phone: +91-XXXXXXXXXX</p>
          <p className="text-sm text-gray-600">Email: hello@onlineclassedge.com</p>
          <p className="text-sm text-gray-600">Address: Multiple city centres (city-based branches optional)</p>

          <div className="mt-4">
            <h5 className="font-semibold">Follow us</h5>
            <div className="flex gap-3 mt-2">
              <a href="#">Instagram</a>
              <a href="#">YouTube</a>
              <a href="#">Telegram</a>
            </div>
          </div>

          <div className="mt-6">
            <a href="https://wa.me/918766279079" className="inline-block px-4 py-2 bg-green-600 text-white rounded">WhatsApp Us</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Blog() {
  const posts = [
    { id: 1, title: "How to prepare for Boards: 12-week plan", excerpt: "A focused weekly plan to cover syllabus and revision." },
    { id: 2, title: "JEE Foundation tips for Class 11", excerpt: "Build problem-solving habits and consistent practice." },
  ];
  return (
    <section className="container mx-auto px-4 py-12">
      <h3 className="text-2xl font-bold">Blog & Resources</h3>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {posts.map((p) => (
          <article key={p.id} className="p-4 bg-white rounded shadow-sm">
            <h4 className="font-semibold">{p.title}</h4>
            <p className="text-sm text-gray-600 mt-2">{p.excerpt}</p>
            <a className="text-blue-600 text-sm mt-3 inline-block" href="#">Read more</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="container mx-auto px-4 py-8 grid md:grid-cols-3 gap-4">
        <div>
          <h5 className="font-semibold">OnlineClassEdge</h5>
          <p className="text-sm text-gray-600 mt-2">Excel in Boards. Build Strong Foundation for JEE & NEET.</p>
        </div>
        <div>
          <h5 className="font-semibold">Quick Links</h5>
          <ul className="text-sm mt-2 text-gray-600">
            <li>Courses</li>
            <li>Faculty</li>
            <li>Blog</li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold">Contact</h5>
          <p className="text-sm text-gray-600 mt-2">onlineclassedge25@gmail.com</p>
          <p className="text-sm text-gray-600">+91-8766279079</p>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 py-4">© {new Date().getFullYear()} OnlineClassEdge — All rights reserved</div>
    </footer>
  );
}

function WhatsAppFab() {
  return (
    <a href="https://wa.me/918766279079" className="fixed right-4 bottom-4 shadow-lg rounded-full p-3 bg-green-600 text-white">
      <span className="sr-only">Chat on WhatsApp</span>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M21 12.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-2.6-11.6 8.38 8.38 0 0 1 3.5 2.1" />
        <path d="M22 2l-5 5" />
      </svg>
    </a>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <Features />
                  <Courses />
                </>
              }
            />
            <Route path="/courses" element={<Courses />} />
            <Route path="/faculty" element={<FacultyPage />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="*" element={<div className="container mx-auto p-8">Page not found — <Link to="/">Go Home</Link></div>} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFab />
      </div>
    </Router>
  );
}
