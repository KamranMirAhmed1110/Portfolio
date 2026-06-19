'use client';

import CallToAction from '@/sections/call-to-action';
import FaqSection from '@/sections/faq-section';
import Features from '@/sections/features';
import HeroSection from '@/sections/hero-section';
import PricingPlans from '@/sections/pricing-plans';
import Testimonials from '@/sections/testimonials';
import TrustedCompanies from '@/sections/trusted-companies';
import WorkflowSteps from '@/sections/workflow-steps';
import AboutMe from '@/sections/about';
import Contact from '@/sections/contact';
import Experience from '@/sections/experience';
import Projects from '@/sections/projects';

export default function Page() {
    return (
        <main className='px-4'>
            <HeroSection />
            <AboutMe />
            {/* <TrustedCompanies /> */}
            <Features />
            <Projects />
            <Experience />
            {/* <WorkflowSteps />
            <Testimonials /> */}
            {/* <FaqSection />
            <PricingPlans />
            <CallToAction /> */}
            <Contact />
        </main>
    );
}
