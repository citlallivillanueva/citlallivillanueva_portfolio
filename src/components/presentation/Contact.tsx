import { Linkedin, Instagram } from "lucide-react";

const details = [
  { label: "Email", value: "citlallivillanuevav@gmail.com", href: "mailto:citlallivillanuevav@gmail.com" },
  { label: "Phone", value: "(917) 774-3102", href: "tel:+19177743102" },
  { label: "Location", value: "New York, NY" },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="px-8 md:px-16 lg:px-32 max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <h2 className="font-serif text-6xl md:text-8xl font-light tracking-tight text-foreground mb-4">
            Contact
          </h2>
          <div className="w-20 h-px bg-border mt-8" />
        </div>

        <p className="font-serif text-3xl md:text-4xl font-light leading-tight tracking-tight text-foreground max-w-2xl mb-12">
          Ready to collaborate? Let’s talk fashion and storytelling.
        </p>

        <dl className="grid sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] gap-x-12 gap-y-8 border-t border-border pt-10">
          {details.map((item) => (
            <div key={item.label}>
              <dt className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">{item.label}</dt>
              <dd className="font-sans text-base text-foreground break-all sm:break-normal">
                {item.href ? (
                  <a href={item.href} className="hover:text-taupe transition-colors duration-500">
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
          <div>
            <dt className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Social</dt>
            <dd className="flex flex-col gap-2 font-sans text-base text-foreground">
              <a
                href="https://www.linkedin.com/in/citlalli-villanueva"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-taupe transition-colors duration-500"
              >
                <Linkedin size={16} strokeWidth={1.5} /> LinkedIn
              </a>
              <a
                href="https://instagram.com/knittedbycitlalli"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-taupe transition-colors duration-500"
              >
                <Instagram size={16} strokeWidth={1.5} /> @knittedbycitlalli
              </a>
            </dd>
          </div>
        </dl>

        <div className="mt-20 pt-10 border-t border-border text-center">
          <div className="font-sans text-xs text-muted-foreground tracking-[0.3em] uppercase">
            © {new Date().getFullYear()} Citlalli Villanueva. All Rights Reserved.
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
