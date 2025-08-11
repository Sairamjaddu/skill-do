import SEO from "@/components/SEO";

export default function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy — Skills.do" description="Understand how Skills.do collects, uses, and safeguards your personal data." />
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4 font-display">Privacy Policy</h1>
        <article className="prose prose-slate max-w-none">
          <p>We value your privacy. This policy explains the data we collect, how we use it, and your rights regarding your information.</p>
          <h2>Data Collection</h2>
          <p>We collect information you provide in forms and usage data to improve our services.</p>
          <h2>Data Usage</h2>
          <p>We use your data to process admissions, provide support, and communicate updates.</p>
        </article>
      </section>
    </>
  );
}
