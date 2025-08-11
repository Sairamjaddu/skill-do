import SEO from "@/components/SEO";

export default function Cancellation() {
  return (
    <>
      <SEO title="Course Cancellation Policy — Skills.do" description="Read Skills.do's course cancellation policy for enrolled learners." />
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4 font-display">Course Cancellation Policy</h1>
        <article className="prose prose-slate max-w-none">
          <p>Course cancellations must be requested within the specified timeline. Administrative charges may apply.</p>
          <h2>Eligibility</h2>
          <p>Eligibility depends on the course start date and completion status.</p>
        </article>
      </section>
    </>
  );
}
