import type { Metadata } from "next"
import { ContactContent } from "@/components/contact/contact-content"

export const metadata: Metadata = {
  title: "Contact Us | Frankline's",
  description:
    "Get in touch with Frankline's. We'd love to hear from you — questions, feedback, or partnership inquiries.",
}

export default function ContactPage() {
  return <ContactContent />
}
