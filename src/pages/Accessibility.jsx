import React from 'react';
import InfoPageLayout from '../components/InfoPageLayout';

const Accessibility = () => (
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
          'If you have difficulty accessing any part of BHOJEYORA, or have a suggestion for improvement, please email hello@recipehub.com. Include the page address, what you were trying to do, and any assistive technology or browser details you are comfortable sharing.',
          'We will review accessibility feedback and do our best to respond and provide the requested information in an accessible format.',
        ],
      },
    ]}
  />
);

export default Accessibility;
