import { ContactExperience } from "@/components/contact/ContactExperience";

export function ContactSection() {
  return (
    <section id="contact" className="contact section-light" data-theme="light">
      <div className="contact-inner">
        <h2 className="contact-title">연락처</h2>
        <p className="contact-lead">
          궁금한 점이나 제안이 있다면 편하게 연락 주세요.
        </p>
        <ContactExperience />
      </div>
    </section>
  );
}
