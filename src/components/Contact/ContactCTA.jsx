import { Download, Mail } from 'lucide-react';
import Section from '../Layout/Section';
import ContactForm from './ContactForm';
import Button from '../UI/Button';
import SocialLinks from '../UI/SocialLinks';
import { personalInfo } from '../../data/socials';

const ContactCTA = () => (
  <Section
    id="contact"
    eyebrow="Get In Touch"
    title="Interested in working together?"
    description="Open to full-time opportunities, frontend roles, freelance projects, and enterprise application development collaborations."
  >
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <p className="text-text-secondary">{personalInfo.responseTime}</p>

        <div className="mt-6 flex flex-col gap-3">
          <Button href={`mailto:${personalInfo.email}`} icon={Mail} className="w-fit">
            {personalInfo.email}
          </Button>
          <Button href={personalInfo.resumeUrl} variant="secondary" icon={Download} className="w-fit">
            Download Resume
          </Button>
        </div>

        <div className="mt-8">
          <SocialLinks />
        </div>
      </div>

      <ContactForm />
    </div>
  </Section>
);

export default ContactCTA;
