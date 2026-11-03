import React from 'react';
import { Link } from 'react-router-dom';
import InfoPageLayout from '../components/InfoPageLayout';
import PageMeta from '../components/PageMeta';

const Accessibility = () => (
  <>
    <PageMeta
      title="Accessibility Statement"
      path="/accessibility"
      description="Read about BHOJEYORA's accessibility goals and current feedback options."
    />
    <InfoPageLayout
      title="Accessibility Statement"
      intro="BHOJEYORA is working to make its recipes and website easier for everyone to use."
      sections={[
        {
          title: 'Our approach',
          content: [
            'We aim to make BHOJEYORA accessible to people using a range of devices and assistive technologies. Our goal is to follow the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA where reasonably achievable. This is an ongoing effort, not a claim that every part of the site currently meets every guideline.',
          ],
        },
        {
          title: 'Ongoing improvements',
          content: [
            'We work to use clear headings, readable text, keyboard-operable controls, and descriptive alternative text for meaningful food images. Accessibility can vary across browsers, devices, and third-party content, and some issues may remain.',
          ],
        },
        {
          title: 'Feedback and assistance',
          content: [
            <>
              We do not currently publish a public email address or contact form. The{' '}
              <Link to="/contact" className="font-semibold text-hunter-green underline underline-offset-4">Contact page</Link>{' '}
              explains the current status.
            </>,
            'When a public feedback channel becomes available, please include the page address, what you were trying to do, and any assistive technology or browser details you are comfortable sharing.',
          ],
        },
      ]}
    />
  </>
);

export default Accessibility;
