import { ContactExperience } from "@/components/contact/ContactExperience";

export function ContactSection() {
  return (
    <section id="contact" className="contact section-light" data-theme="light">
      <div className="contact-inner">
        <h2 className="contact-title">연락처</h2>
        <ContactExperience />
      </div>
    </section>
  );
}
