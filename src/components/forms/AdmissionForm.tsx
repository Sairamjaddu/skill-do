import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "@/hooks/use-toast";
import { courses } from "@/data/courses";

export const AdmissionForm = () => {
  const [timing, setTiming] = useState("weekday");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const companyEmail = "admissions@skills.do"; // TODO: confirm the official company email
    const form = e.currentTarget as HTMLFormElement;
    const fd = new FormData(form);
    const name = String(fd.get("name") || "");
    const phone = String(fd.get("phone") || "");
    const email = String(fd.get("email") || "");
    const subject = `New Admission Enquiry — ${name || "Prospect"}`;
    const body = `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nPreferred timing: ${timing}`;

    toast({ title: "Opening email", description: "Your mail app will open with pre-filled details." });
    window.location.href = `mailto:${companyEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" required />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div className="sm:col-span-2">
          <Label>Course</Label>
          <Select defaultValue={courses[0]?.slug}>
            <SelectTrigger>
              <SelectValue placeholder="Select a course" />
            </SelectTrigger>
            <SelectContent>
              {courses.map((c) => (
                <SelectItem key={c.slug} value={c.slug}>{c.title}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label className="mb-2 block">Preferred timing</Label>
        <RadioGroup value={timing} onValueChange={setTiming} className="flex gap-6">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="weekday" id="weekday" />
            <Label htmlFor="weekday">Weekday</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="weekend" id="weekend" />
            <Label htmlFor="weekend">Weekend</Label>
          </div>
        </RadioGroup>
      </div>

      <Button type="submit" className="w-full">Send</Button>
    </form>
  );
};

export default AdmissionForm;
