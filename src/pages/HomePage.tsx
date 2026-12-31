import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import MetricsSignatureCount from "@/components/sections/metrics/MetricsSignatureCount";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import FaqTwoVoiceAccordion from "@/components/sections/faq/FaqTwoVoiceAccordion";
import ContactVisitSlab from "@/components/sections/contact/ContactVisitSlab";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="Blessed Elegance Cuts & Styles"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          introDelay={2.6}
          eyebrow="Hair salon, Charlotte, NC"
          title="Blessed Elegance"
          serifTitle="Cuts, color, and care"
          primaryButton={{
            text: "Call to book",
            href: "#contact-visit-slab"
          }}
          secondaryButton={{
            text: "See services",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/top-view-scissors-dispenser_23-2148108757.jpg?_wi=1"
          imageAlt="stylist cutting client's hair"
          marquee={[
            "For others, a haircut is a chore",
            "For us, it is craft and care"
          ]}
          ariaLabel="Introduction"
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="BE"
          label="Built around you"
          text="Every appointment begins by listening closely to your hair before lifting the shears."
          serifWords={[
            "listening",
            "hair"
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesSplitCoverSlide" data-webild-section-id="ServicesSplitCoverSlide-1" data-section="services" data-scene>
        <ServicesSplitCoverSlide
          items={[
            {
              serif: "Clean",
              title: "Cuts",
              description: "Shaped to your texture and daily routine, finished with a clean blowout.",
              imageSrc: "https://img.b2bpic.net/free-photo/gloomy-girl-looking-her-hair-need-new-haircut_176420-21630.jpg",
              imageAlt: "Gloomy girl looking at her hair, need new haircut",
              href: "#contact-visit-slab",
              linkText: "Call us"
            },
            {
              serif: "Rich",
              title: "Color",
              description: "Dimensional highlights and vibrant color blended to flatter your natural tone.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-blue-coat-street_158595-2571.jpg",
              imageAlt: "woman in the blue coat on the street",
              href: "#contact-visit-slab",
              linkText: "Call us"
            },
            {
              serif: "Deep",
              title: "Care",
              description: "Restorative conditioning treatments that rebuild moisture, softness, and lasting shine.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-with-blue-eyes-black-dress-with-her-arms-crossed_613910-14326.jpg",
              imageAlt: "A young woman with blue eyes in a black dress with her arms crossed.",
              href: "#contact-visit-slab",
              linkText: "Call us"
            }
          ]}
          coverImageSrc="https://img.b2bpic.net/free-photo/dry-flower-near-hairdressing-supplies_23-2147711593.jpg"
          coverImageAlt="Dry flower near hairdressing supplies"
          caption="Charlotte, 2026"
          linkText="Explore"
        />
      </div>

      <div id="metrics-signature-count" data-webild-section="MetricsSignatureCount" data-webild-section-id="MetricsSignatureCount-1" data-section="metrics-signature-count">
        <MetricsSignatureCount
          title="Years behind"
          serifTitle="the chair"
          description="Serving clients across Charlotte with steady, reliable care."
          items={[
            {
              value: 1500,
              suffix: "+",
              label: "Happy clients"
            },
            {
              value: 10,
              suffix: "+",
              label: "Years styling"
            },
            {
              value: 5000,
              suffix: "+",
              label: "Services performed"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="Blessed Elegance"
          heavyTitle="Words"
          serifTitle="from the chair"
          items={[
            {
              quote: "Hands down the cleanest haircut I have had in Charlotte.",
              name: "Lauren Shaw",
              role: "Regular client",
              imageSrc: "https://img.b2bpic.net/free-photo/stylist-working-with-girl-salon_23-2147769840.jpg",
              imageAlt: "Stylist working with girl in salon"
            },
            {
              quote: "Friendly staff, sharp attention to detail, and no rushing.",
              name: "Daniel Ramirez",
              role: "First-time visitor",
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-pensive-man-is-waiting-his-turn-get-haircut-busy-barbershop_613910-21489.jpg",
              imageAlt: "Attractive pensive man is waiting for his turn to get a haircut at busy barbershop."
            },
            {
              quote: "My highlights came out even, bright, and easy to grow out.",
              name: "Hannah Kelly",
              role: "Color client",
              imageSrc: "https://img.b2bpic.net/free-photo/skin-care-beauty-beautiful-blond-girl-gazing-camera-smiling-flirty-standing-dress-against-white-background_176420-50401.jpg",
              imageAlt: "Skin care and beauty Beautiful blond girl gazing at camera smiling flirty standing in dress against white background"
            },
            {
              quote: "Same great cut every single time I come in.",
              name: "Jacob Price",
              role: "Regular client",
              imageSrc: "https://img.b2bpic.net/free-photo/client-getting-beard-shaving-barber-shop_1163-2028.jpg",
              imageAlt: "Client getting beard shaving in barber shop"
            },
            {
              quote: "The deep conditioning left my hair softer for weeks.",
              name: "Megan Fletcher",
              role: "Treatment client",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-washing-head-hairsalon_1157-27180.jpg",
              imageAlt: "Woman washing head in a hairsalon"
            }
          ]}
        />
      </div>

      <div id="faq-two-voice-accordion" data-webild-section="FaqTwoVoiceAccordion" data-webild-section-id="FaqTwoVoiceAccordion-1" data-section="faq-two-voice-accordion">
        <FaqTwoVoiceAccordion
          titleHeavy="Before you"
          titleSerif="visit"
          description="Quick answers about our salon and how to book."
          linkText="Call or visit us"
          items={[
            {
              title: "Where are you located?",
              description: "You can find us at 5727 N Sharon Amity Rd c, Charlotte, NC 28215."
            },
            {
              title: "Do I need an appointment?",
              description: "Appointments are strongly recommended so we can give you enough time in the chair."
            },
            {
              title: "What services do you provide?",
              description: "We offer precision cuts, coloring and highlights, and deep conditioning treatments."
            }
          ]}
          linkHref="#contact-visit-slab"
        />
      </div>

      <div id="contact-visit-slab" data-webild-section="ContactVisitSlab" data-webild-section-id="ContactVisitSlab-1" data-section="contact-visit-slab">
        <ContactVisitSlab
          title="Visit us"
          serifTitle="In Charlotte"
          openTitle="Reach the salon"
          findLabel="Find us"
          callLabel="Call us"
          writeLabel="Write us"
          imageAlt="Stylish woman near counter"
          nameLabel="Name"
          emailLabel="Email"
          dayLabel="Day"
          timeLabel="Time"
          messageLabel="How can we help?"
          submitText="Send message"
          sentText="Thanks, we will reply soon"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          imageSrc="https://img.b2bpic.net/free-photo/stylish-woman-near-counter_23-2147786786.jpg"
          address="5727 N Sharon Amity Rd c, Charlotte, NC 28215"
          phone=""
          email=""
          hours={[]}
          askTime={false}
        />
      </div>
    </>
  );
}
