import { useMemo, useState } from "react";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CourseCard } from "@/components/CourseCard";
import { LeadForm } from "@/components/forms/LeadForm";
import { courses } from "@/data/courses";
import student1 from "@/assets/student-1.jpg";
import student2 from "@/assets/student-2.jpg";
import student3 from "@/assets/student-3.jpg";
import student4 from "@/assets/student-4.jpg";
import student5 from "@/assets/student-5.jpg";
import student6 from "@/assets/student-6.jpg";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const faqs = [
  { q: "What is Skills.do?", a: "Skills.do is a modern skill development platform offering expert-led courses with placement support." },
  { q: "Do you offer placement assistance?", a: "Yes, we provide interview prep, resume building, and hiring partner referrals." },
  { q: "Are the courses beginner-friendly?", a: "Absolutely. We start from fundamentals and move to advanced topics." },
  { q: "Do I get certifications?", a: "Yes, multiple certifications are guided across programs." },
  { q: "What are the class timings?", a: "Flexible Weekday and Weekend batches are available." },
  { q: "Is there a free demo?", a: "Yes, you can book a free demo session from any course page." },
  { q: "Are projects included?", a: "Yes, all programs include live or simulated projects." },
  { q: "Do you provide doubt support?", a: "Mentors offer regular doubt-solving sessions." },
  { q: "How do I enroll?", a: "Use the Admission page to apply and complete payment." },
  { q: "Can I switch batches?", a: "Batch switches are allowed as per policy and availability." },
];

export default function Index() {
  const [query, setQuery] = useState("");
  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter((c) => {
      const haystack = [
        c.title,
        c.tagline,
        c.statsLine,
        c.slug,
        ...(c.modules || []),
        ...(c.projects || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Skills.do',
    url: 'https://skills.do',
    sameAs: []
  };

  return (
    <>
      <SEO title="Skills.do — Skill Development & Training" description="Expert-led courses with certifications and placement support. Explore DevOps, Testing, Python, Flutter, Java, Cyber Security, and more." jsonLd={orgJsonLd} />
      <section className="container mx-auto px-4 pt-4 flex justify-center items-center min-h-[300px]">
        <div className="max-w-md w-full">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search courses" aria-label="Search courses" value={query} onChange={(e) => setQuery(e.currentTarget.value)} />
          </div>
        </div>
      </section>

      {/* Hero */}
      <section className="container mx-auto px-4 pt-12 pb-16 grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6 animate-enter">
          <h1 className="text-5xl font-extrabold tracking-tight font-display">Build Job‑Ready Skills</h1>
          <p className="text-lg text-muted-foreground max-w-xl">Learn from industry mentors with hands‑on projects, guided certifications, and dedicated placement support.</p>
          <div className="flex gap-3">
            <a href="#courses"><Button>Explore Courses</Button></a>
            <Button asChild variant="secondary"><Link to="/admission">Join Now</Link></Button>
          </div>
        </div>
        <div className="rounded-xl border p-6 bg-gradient-to-br from-background to-secondary/50">
          <h3 className="text-xl font-semibold mb-4">Get a callback</h3>
          <LeadForm />
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-6 font-display">Top Courses</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((c) => (
            <CourseCard key={c.slug} slug={c.slug} title={c.title} tagline={c.tagline} stats={c.statsLine} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-6 font-display">Student Stories</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[{img:student1,name:'Aarav',role:'QA Engineer'},{img:student2,name:'Diya',role:'DevOps Engineer'},{img:student3,name:'Rohit',role:'Python Developer'}].map((s, i) => (
            <Card key={i} className="hover-scale">
              <CardContent className="pt-6 flex items-center gap-4">
                <img src={s.img} alt={`${s.name} placement`} className="h-16 w-16 rounded-full object-cover" loading="lazy" />
                <div>
                  <div className="font-medium">{s.name}</div>
                  <div className="text-sm text-muted-foreground">Placed as {s.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Placement Showcase */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-6 font-display">Placement Showcase</h2>
        <div className="grid gap-6 grid-cols-2 md:grid-cols-3">
          {[student1,student2,student3,student4,student5,student6].map((img, i) => (
            <div key={i} className="flex items-center gap-3 border rounded-md p-3">
              <img src={img} alt={`Placed student ${i+1}`} className="h-12 w-12 rounded-full object-cover" loading="lazy" />
              <div>
                <div className="text-sm font-medium">Student #{i+1}</div>
                <div className="text-xs text-muted-foreground">Placed at Top MNC</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-6 font-display">Certifications You Can Earn</h2>
        <div className="flex flex-wrap gap-2">
          {["ISTQB","AWS","Azure","GCP","Selenium","Jenkins","Kubernetes","Terraform","Meta Ads","Google Ads"].map((c) => (
            <span key={c} className="px-3 py-1 rounded-full bg-secondary text-foreground text-sm">{c}</span>
          ))}
        </div>
      </section>

      {/* Companies */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-6 font-display">Hiring Partners</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {["TCS","Infosys","Accenture","Wipro","Cognizant","Capgemini","HCL","Tech Mahindra"].map((name) => (
            <div key={name} className="border rounded-md p-4 text-center text-sm text-muted-foreground">{name}</div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-6 font-display">FAQs about Skills.do</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Lead Form */}
      <section className="container mx-auto px-4 pb-20">
        <div className="rounded-xl border p-6 bg-gradient-to-br from-background to-secondary/50">
          <h2 className="text-2xl font-semibold mb-3">Get course details in your inbox</h2>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
