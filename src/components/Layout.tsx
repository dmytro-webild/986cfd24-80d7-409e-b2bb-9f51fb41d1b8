import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="contour">
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="Blessed Elegance Cuts & Styles"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq-two-voice-accordion"
            },
            {
              name: "Contact",
              href: "#contact-visit-slab"
            }
          ]}
          primaryButton={{
            text: "Call to book",
            href: "#contact-visit-slab"
          }}
          contact={[
            {
              label: "Email us",
              href: "#contact-visit-slab"
            },
            {
              label: "Call us",
              href: "#contact-visit-slab"
            },
            {
              label: "5727 N Sharon Amity Rd c, Charlotte, NC 28215",
              href: "#contact-visit-slab"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="contour">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="Blessed Elegance"
          titleSerif="Cuts & Styles."
          imageSrc="https://img.b2bpic.net/free-photo/top-view-scissors-dispenser_23-2148108757.jpg?_wi=2"
          imageAlt="Stylist performing a precision haircut at Blessed Elegance Cuts & Styles"
          pagesTitle="Explore"
          pages={[
            {
              label: "Home",
              href: "#hero"
            },
            {
              label: "About",
              href: "#about"
            },
            {
              label: "Services",
              href: "#services"
            },
            {
              label: "Reviews",
              href: "#testimonial"
            },
            {
              label: "FAQ",
              href: "#faq-two-voice-accordion"
            },
            {
              label: "Visit us",
              href: "#contact-visit-slab"
            }
          ]}
          socialsTitle="Follow us"
          socials={[
            {
              label: "Instagram",
              href: "#"
            },
            {
              label: "Facebook",
              href: "#"
            },
            {
              label: "Google Maps",
              href: "https://maps.google.com"
            }
          ]}
          buttonText="Call to book"
          buttonHref="#contact-visit-slab"
          legal={[
            {
              label: "Privacy policy",
              href: "#"
            },
            {
              label: "Terms",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
