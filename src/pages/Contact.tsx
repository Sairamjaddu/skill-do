import SEO from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

export default function Contact() {
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message sent", description: "We'll get back to you soon." });
  };

  return (
    <>
      <SEO title="Contact — Skills.do" description="Get in touch with Skills.do for support, admissions, and general inquiries." />
      <section className="container mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
        <div>
          <h1 className="text-3xl font-bold mb-4 font-display">Contact Us</h1>
          <p className="text-sm text-muted-foreground mb-4">Support: +91 98765 43210</p>
          <p className="text-sm text-muted-foreground mb-8">Admissions: +91 91234 56789</p>
          <form onSubmit={onSubmit} className="grid gap-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" required />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" required rows={5} />
            </div>
            <Button type="submit">Send</Button>
          </form>
        </div>
        <div className="rounded-lg border p-6">
          <h2 className="text-xl font-semibold mb-2">We’re here to help</h2>
          <p className="text-sm text-muted-foreground">Our team will assist you with course selection, fees, scheduling, and placement queries.</p>
        </div>
      </section>
    </>
  );
}
