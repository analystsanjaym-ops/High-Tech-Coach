import { useRef } from "react";
import Hero from "@/components/sections/Hero";
import ClassBreakdown from "@/components/sections/ClassBreakdown";
import WhoItsFor from "@/components/sections/WhoItsFor";
import WhatYouLearn from "@/components/sections/WhatYouLearn";
import AboutCoach from "@/components/sections/AboutCoach";
import RegistrationForm from "@/components/sections/RegistrationForm";
import WhatsAppFloat from "@/components/sections/WhatsAppFloat";
import Footer from "@/components/sections/Footer";

export default function Landing() {
  const formRef = useRef(null);

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main data-testid="landing-page" className="bg-[#0B132B] text-white">
      <Hero onRegister={scrollToForm} />
      <ClassBreakdown />
      <WhoItsFor onRegister={scrollToForm} />
      <WhatYouLearn />
      <AboutCoach />
      <RegistrationForm ref={formRef} />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
