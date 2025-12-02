"use client"

import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardFour from '@/components/sections/feature/FeatureCardFour';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { FileText, Github, Globe, Linkedin, Palette, Play, Share2, Twitter, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="small"
      sizing="large"
      background="fluid"
      cardStyle="glass-flat"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="minimal"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Cocochambo"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Services", id: "features" },
            { name: "About", id: "about" },
            { name: "Team", id: "team" }
          ]}
          button={{
            text: "Get Started",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="COCOCHAMBO"
          description="Award-winning design agency creating transformative visual experiences"
          buttons={[
            { text: "View Our Work", href: "services" },
            { text: "Contact Us", href: "contact" }
          ]}
          slides={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669296554-ky1g8ydp.jpg",
              imageAlt: "Modern creative design studio workspace"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669297992-qfsmrsm7.jpg",
              imageAlt: "Design agency interior with colorful creative space"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669299597-10w5d4vj.jpg",
              imageAlt: "Graphic designer working on computer"
            }
          ]}
          autoplayDelay={5000}
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About Cocochambo"
          description={[
            "We are a passionate team of designers, strategists, and creators dedicated to crafting exceptional visual experiences that elevate brands.",
            "Since our founding, we have worked with innovative companies across industries to transform their creative vision into compelling designs that resonate with audiences and drive real business results.",
            "Our approach combines strategic thinking with artistic excellence, ensuring every project delivers both aesthetic beauty and measurable impact."
          ]}
          buttons={[
            { text: "Learn More", href: "team" }
          ]}
          showBorder={true}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardFour
          title="Our Services"
          description="Comprehensive design solutions tailored to your unique brand needs"
          tag="What We Offer"
          textboxLayout="default"
          animationType="slide-up"
          features={[
            {
              title: "Brand Identity",
              description: "Logo design, color palettes, and complete brand guidelines that capture your essence",
              icon: Palette
            },
            {
              title: "UI/UX Design",
              description: "User-centered digital experiences that combine beauty with functionality",
              icon: Zap
            },
            {
              title: "Web Design",
              description: "Stunning websites that engage visitors and convert them into customers",
              icon: Globe
            },
            {
              title: "Print Design",
              description: "Compelling visual materials including brochures, packaging, and marketing collateral",
              icon: FileText
            },
            {
              title: "Motion Graphics",
              description: "Animated content and video graphics that bring your brand to life",
              icon: Play
            },
            {
              title: "Social Media",
              description: "Cohesive visual content strategy for all your social platforms",
              icon: Share2
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardTwo
          title="Meet Our Team"
          description="Talented professionals passionate about creating exceptional design experiences"
          tag="Our Team"
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          members={[
            {
              id: "1",
              name: "Sofia Martinez",
              role: "Creative Director",
              description: "Strategic creative leader with 12 years of experience in brand transformation and visual storytelling",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669300629-h85i1nib.jpg",
              imageAlt: "Sofia Martinez, Creative Director",
              socialLinks: [
                { icon: Linkedin, url: "https://linkedin.com" },
                { icon: Twitter, url: "https://twitter.com" }
              ]
            },
            {
              id: "2",
              name: "Alex Chen",
              role: "Lead Designer",
              description: "Expert in digital design and user experience with a focus on creating intuitive interfaces",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669301545-zo0xeb04.jpg",
              imageAlt: "Alex Chen, Lead Designer",
              socialLinks: [
                { icon: Linkedin, url: "https://linkedin.com" },
                { icon: Globe, url: "https://portfolio.com" }
              ]
            },
            {
              id: "3",
              name: "Maya Patel",
              role: "Brand Strategist",
              description: "Strategic thinker specializing in brand positioning and market research for breakthrough campaigns",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669302550-72tn82zq.jpg",
              imageAlt: "Maya Patel, Brand Strategist",
              socialLinks: [
                { icon: Linkedin, url: "https://linkedin.com" },
                { icon: Twitter, url: "https://twitter.com" }
              ]
            },
            {
              id: "4",
              name: "James Wilson",
              role: "Design Developer",
              description: "Creative technologist bringing designs to life with clean, efficient, and responsive code",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669303827-ognryo0s.jpg",
              imageAlt: "James Wilson, Design Developer",
              socialLinks: [
                { icon: Github, url: "https://github.com" },
                { icon: Linkedin, url: "https://linkedin.com" }
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Client Testimonials"
          description="What our partners say about working with Cocochambo"
          tag="Success Stories"
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          testimonials={[
            {
              id: "1",
              name: "Emma Johnson",
              role: "CEO",
              company: "TechVentures Inc",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669305258-x6tfl7im.jpg",
              imageAlt: "Emma Johnson, CEO"
            },
            {
              id: "2",
              name: "Michael Torres",
              role: "Founder",
              company: "StartupHub",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669306402-0t2cqltb.jpg",
              imageAlt: "Michael Torres, Founder"
            },
            {
              id: "3",
              name: "Sarah Kim",
              role: "Marketing Director",
              company: "BrandCo",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669307357-k8mhqc0i.jpg",
              imageAlt: "Sarah Kim, Marketing Director"
            },
            {
              id: "4",
              name: "David Anderson",
              role: "Product Manager",
              company: "DesignStudio Pro",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669308597-qbpyckkq.jpg",
              imageAlt: "David Anderson, Product Manager"
            },
            {
              id: "5",
              name: "Lisa Zhang",
              role: "Creative Lead",
              company: "InnovateLabs",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669309868-avrvk9dw.jpg",
              imageAlt: "Lisa Zhang, Creative Lead"
            },
            {
              id: "6",
              name: "Robert Brown",
              role: "Operations Director",
              company: "Growth Partners",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669310994-ugry0x9r.jpg",
              imageAlt: "Robert Brown, Operations Director"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Find answers to common questions about our design services and process"
          tag="FAQ"
          textboxLayout="default"
          animationType="smooth"
          mediaPosition="left"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669312585-vt7sotc3.jpg"
          imageAlt="Design thinking workshop and creative collaboration"
          faqs={[
            {
              id: "1",
              title: "What is your typical design process?",
              content: "Our process begins with discovery and research to understand your goals. We then create concepts, refine them based on feedback, and deliver final designs with all necessary assets and guidelines."
            },
            {
              id: "2",
              title: "How long do projects typically take?",
              content: "Project timelines vary based on scope and complexity. Branding projects typically take 4-8 weeks, while website designs usually span 6-12 weeks. We provide detailed timelines during the initial consultation."
            },
            {
              id: "3",
              title: "Do you offer revisions?",
              content: "Yes, we include revision rounds in all our packages. Our goal is your complete satisfaction, and we work collaboratively until you are happy with the final design."
            },
            {
              id: "4",
              title: "Can you work with our existing brand?",
              content: "Absolutely. We can evolve and enhance existing brands or create entirely new visual identities. We work with your current assets and guidelines to ensure consistency."
            },
            {
              id: "5",
              title: "What deliverables do we receive?",
              content: "Deliverables depend on your project but typically include design files, brand guidelines, high-resolution images, web-ready assets, and documentation for implementation."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Let's Connect"
          title="Ready to elevate your brand?"
          description="Get in touch with our team to discuss your next design project. We would love to hear about your vision and how we can bring it to life."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764669313819-8iega3gq.jpg"
          imageAlt="Modern office meeting room with creative team"
          mediaPosition="right"
          inputPlaceholder="Enter your email address"
          buttonText="Get In Touch"
          termsText="We respect your privacy. We will only contact you about your inquiry."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Cocochambo"
          copyrightText="© 2025 Cocochambo Design Agency. All rights reserved."
          columns={[
            {
              title: "Services",
              items: [
                { label: "Brand Identity", href: "features" },
                { label: "UI/UX Design", href: "features" },
                { label: "Web Design", href: "features" },
                { label: "Print Design", href: "features" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Team", href: "team" },
                { label: "Testimonials", href: "testimonials" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              title: "Legal",
              items: [
                { label: "Privacy Policy", href: "https://example.com/privacy" },
                { label: "Terms of Service", href: "https://example.com/terms" },
                { label: "Cookie Policy", href: "https://example.com/cookies" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}