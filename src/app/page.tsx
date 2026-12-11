import {
  AffiliateSection,
  BlogsSection,
  ClientFeedbackSection,
  CounterSection,
  CountriesSection,
  FaqSection,
  FooterSection,
  GlobalGrowthSection,
  HeaderSection,
  HeroSection,
  HowToUseSection,
  KeyFeaturesSection,
  KeyPowerSection,
  PaymentMethodsSection,
  PaymentsSection,
  ServicesSection,
  StorySection,
  WhoCanBenefitSection,
  WhyChooseUsSection,
} from "@/components/sections";
import { AuthModal } from "@/components/ui";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-dark-white">
      <HeaderSection />
      <main>
        <HeroSection />
        <GlobalGrowthSection />
        <CounterSection />
        <ServicesSection />
        <HowToUseSection />
        <PaymentMethodsSection />
        <StorySection />
        <KeyPowerSection />
        <WhoCanBenefitSection />
        <AffiliateSection />
        <WhyChooseUsSection />
        <KeyFeaturesSection />
        <ClientFeedbackSection />
        <CountriesSection />
        <FaqSection />
        <BlogsSection />
        <PaymentsSection />
      </main>
      <FooterSection />
      <AuthModal />
    </div>
  );
}
