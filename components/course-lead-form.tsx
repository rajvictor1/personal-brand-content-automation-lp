"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";

const STATUS_OPTIONS = ["Student", "Working professional", "Business owner", "Freelancer"];

export function CourseLeadForm({ courseName }: { courseName: string }) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const status = String(data.get("status") ?? "");

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_zjgaiae",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_s5q3416",
        {
          from_name: name,
          from_email: email,
          phone,
          company: status,
          message: `Demo class request for ${courseName}. Status: ${status}.`,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "n4OeXbwa_zVHVMPml"
      );

      if (typeof window !== "undefined") {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "demo_booked",
          course: courseName,
          lead_status: status,
        });
      }

      toast.success("Thank you. We will call you to confirm your demo class.");
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try again or email support@brandops.site.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name *</Label>
        <Input id="name" name="name" required placeholder="Your name" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Mobile *</Label>
        <Input id="phone" name="phone" type="tel" required placeholder="+91 98765 43210" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email *</Label>
        <Input id="email" name="email" type="email" required placeholder="you@example.com" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="status">I am a… *</Label>
        <select
          id="status"
          name="status"
          required
          defaultValue=""
          className="flex h-10 w-full rounded-md border border-white/15 bg-background px-3 py-2 text-sm"
        >
          <option value="" disabled>
            Choose one
          </option>
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
        Reserve My Seat
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        We&apos;ll call you to confirm your slot. No spam.
      </p>
    </form>
  );
}
