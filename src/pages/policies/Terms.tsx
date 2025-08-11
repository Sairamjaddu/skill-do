import SEO from "@/components/SEO";

export default function Terms() {
  return (
    <>
      <SEO title="Terms & Conditions — Skills.do" description="Read the terms and conditions for using Skills.do services and courses." />
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4 font-display">Terms & Conditions</h1>
        <article className="prose prose-slate max-w-none">
          <p>Welcome to Skills.do. By accessing our website and enrolling in our programs, you agree to the following terms and conditions. This includes policies on enrollment, fees, intellectual property, and conduct.</p>
          <h2>Use of Services</h2>
          <p>Users must comply with applicable laws and refrain from misuse of the platform. Course content is for personal learning only.</p>
          <h2>Payments & Refunds</h2>
          <p>Fees are payable as per the selected course. Refunds are governed by our Fees Refund Policy.</p>
        </article>
      </section>
    </>
  );
}
