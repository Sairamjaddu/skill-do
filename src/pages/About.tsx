import SEO from "@/components/SEO";

export default function About() {
  return (
    <>
      <SEO title="About Us — Skills.do" description="Skills.do is on a mission to make job-ready education accessible with expert mentors and real projects." />
      <section className="container mx-auto px-4 py-12 space-y-10">
        <header>
          <h1 className="text-3xl font-bold mb-3 font-display">About Skills.do</h1>
          <p className="text-muted-foreground max-w-2xl">We are a modern training platform helping learners build real skills with practical, mentor-led programs and placement support.</p>
        </header>
        <section>
          <h2 className="text-2xl font-semibold mb-2">Mission</h2>
          <p className="text-sm text-muted-foreground">Empower learners with in-demand skills and real-world experience to accelerate careers.</p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2">Vision</h2>
          <p className="text-sm text-muted-foreground">A world where education translates to employability for everyone.</p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2">Our Story</h2>
          <p className="text-sm text-muted-foreground max-w-3xl">Founded by industry mentors, Skills.do bridges the gap between academia and industry through hands-on training, curated curricula, and personalized placement support.</p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2">Team</h2>
          <p className="text-sm text-muted-foreground">A collective of educators, engineers, and career coaches.</p>
        </section>
      </section>
    </>
  );
}
