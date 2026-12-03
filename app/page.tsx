import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import About from "@/components/About";
import BackToTop from "@/components/back-to-top";
import ContactForm from "@/components/contact-form";
import Hero from "@/components/hero";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import SiteHeader from "@/components/site-header";
import profile from "@/config/profile";
import { navigation } from "@/lib/portfolio";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />

        <section className="contact-section section-shell" id="contact">
          <div className="contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">LET&apos;S CONNECT</p>
              <h2>Have a project<br /><span>in mind?</span></h2>
              <p>
                I&apos;m always glad to connect with fellow developers, learn about opportunities, and talk about
                building for the web.
              </p>
              <div className="contact-details">
                {profile.email ? (
                  <a className="contact-detail" href={`mailto:${profile.email}`}>
                    <Mail size={17} /> {profile.email} <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="contact-detail contact-detail-placeholder"><Mail size={17} /> Add your email address</span>
                )}
                {profile.social.github ? (
                  <a className="contact-detail" href={profile.social.github} target="_blank" rel="noreferrer">
                    <Github size={17} /> GitHub <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="contact-detail contact-detail-placeholder"><Github size={17} /> Add your GitHub profile</span>
                )}
                {profile.social.linkedin ? (
                  <a className="contact-detail" href={profile.social.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="contact-detail contact-detail-placeholder"><Linkedin size={17} /> Add your LinkedIn profile</span>
                )}
                <a className="contact-detail" href="https://t.me/thysodanan" target="_blank" rel="noreferrer">
                  <Send size={17} /> Telegram {profile.telegram} <ArrowUpRight size={14} />
                </a>
                <a className="contact-detail" href="tel:+85510368450">
                  <Phone size={17} /> {profile.phone} <ArrowUpRight size={14} />
                </a>
                <span className="contact-detail contact-detail-placeholder">
                  <MapPin size={17} /> {profile.location}
                </span>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="site-footer page-shell">
        <div className="footer-about">
          <a className="brand footer-brand" href="#home" aria-label={`${profile.name}, back to top`}>
            {profile.initials}<span>.</span>
          </a>
          <p>Computer Science student exploring full-stack development and building useful things for the web.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <div className="footer-socials" aria-label="Social profiles">
          {profile.social.github ? (
            <a href={profile.social.github} target="_blank" rel="noreferrer"><Github size={14} /> GitHub</a>
          ) : (
            <span><Github size={14} /> GitHub · add link</span>
          )}
          {profile.social.linkedin ? (
            <a href={profile.social.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14} /> LinkedIn</a>
          ) : (
            <span><Linkedin size={14} /> LinkedIn · add link</span>
          )}
        </div>
        <p className="footer-copyright">© {new Date().getFullYear()} {profile.name}</p>
      </footer>
      <BackToTop />
    </>
  );
}
