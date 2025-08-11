import { useParams, Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { courseMap, certificatePreview } from "@/data/courses";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LeadForm } from "@/components/forms/LeadForm";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const PlacementLogos = () => (
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
    {["TCS","Infosys","Accenture","Wipro","Cognizant","Capgemini","HCL","Tech Mahindra"].map((name) => (
      <div key={name} className="border rounded-md p-4 text-center text-sm text-muted-foreground">{name}</div>
    ))}
  </div>
);

export default function CoursePage() {
  const { slug } = useParams();
  const course = slug ? courseMap[slug] : undefined;

  if (!course) {
    return (
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-4">Course not found</h1>
        <p className="mb-6">The course you are looking for does not exist.</p>
        <Link to="/" className="story-link">Go back home</Link>
      </div>
    );
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.tagline,
    provider: {
      '@type': 'Organization',
      name: 'Skills.do',
      sameAs: 'https://skills.do'
    }
  };

  return (
    <>
      <SEO title={`${course.title} — Skills.do`} description={course.tagline} jsonLd={jsonLd} />
      <section className="container mx-auto px-4 py-10 grid lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4 animate-enter">
          <h1 className="text-4xl font-extrabold tracking-tight font-display">{course.title}</h1>
          <p className="text-lg text-muted-foreground">{course.tagline}</p>
          <div className="flex gap-3">
            <Link to="/admission"><Button>Enroll Now</Button></Link>
            <a href="#inquiry" className="story-link">Book Free Demo</a>
          </div>
          <div className="text-sm text-muted-foreground">Batch timings: Weekday / Weekend</div>
        </div>
        <div className="w-full h-full">
          <img src={course.heroImage} alt={`${course.title} hero image`} className="w-full h-auto rounded-lg shadow-[var(--shadow-elevated)]" loading="lazy" />
        </div>
      </section>

      <section className="container mx-auto px-4 pb-10 grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Syllabus</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid sm:grid-cols-2 gap-2 list-disc list-inside">
              {course.modules.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Enroll / Demo</CardTitle>
          </CardHeader>
          <CardContent>
            <div id="inquiry" />
            <LeadForm />
          </CardContent>
        </Card>
      </section>

      <section className="container mx-auto px-4 pb-10 grid lg:grid-cols-3 gap-8 items-start">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Certifications & Projects</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">{course.certifications} • Tools: {course.toolsCount} • Projects: {course.projects.length}</p>
            <ul className="list-disc list-inside grid sm:grid-cols-2 gap-2">
              {course.projects.map((p) => (<li key={p}>{p}</li>))}
            </ul>
          </CardContent>
        </Card>
        <div>
          <img src={certificatePreview} alt="Certification preview" className="w-full h-auto rounded-md border" loading="lazy" />
        </div>
      </section>

      <section className="container mx-auto px-4 pb-10">
        <h2 className="text-2xl font-semibold mb-4">Placement Companies</h2>
        <PlacementLogos />
      </section>

      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-2xl font-semibold mb-4">FAQs</h2>
        <Accordion type="single" collapsible className="w-full">
          {course.faq.map((f, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
