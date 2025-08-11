import SEO from "@/components/SEO";
import { AdmissionForm } from "@/components/forms/AdmissionForm";

export default function Admission() {
  return (
    <>
      <SEO title="Enqire Now — Skills.do" description="Apply for your preferred course at Skills.do. Weekday and Weekend batches available." />
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6 font-display">Enqire Now</h1>
        <div className="max-w-2xl">
          <AdmissionForm />
        </div>
      </section>
    </>
  );
}
