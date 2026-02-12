// UIs
import ContactSection from "./Contact";
import CourierCTA from "./CTA";
import HeroSection from "./HeroSection";
import OurService from "./OurServices";
import VacationFeatures from "./VacationFeatures";

const index = () => {
    return (
        <main>
            <HeroSection />
            <OurService />
            <VacationFeatures />
            <CourierCTA />
            <ContactSection />
        </main>
    );
}

export default index;