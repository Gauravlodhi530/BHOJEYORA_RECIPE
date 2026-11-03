import React from 'react';
import InfoPageLayout from '../components/InfoPageLayout';
import PageMeta from '../components/PageMeta';

const TermsConditions = () => (
  <>
    <PageMeta
      title="Terms & Conditions"
      path="/terms-and-conditions"
      description="Read the terms for using BHOJEYORA's vegetarian cooking website."
    />
    <InfoPageLayout
      title="Terms & Conditions"
      intro="These terms explain the basic rules for using BHOJEYORA. By accessing the site, you agree to use it responsibly."
      sections={[
        {
          title: 'Using the website',
          content: [
            'BHOJEYORA provides recipe ideas and general cooking information for personal, non-commercial use. You agree not to misuse the website, interfere with its operation, or use its content in a way that violates applicable law or another person’s rights.',
          ],
        },
        {
          title: 'Recipes and food safety',
          content: [
            'Recipes are provided for general information and inspiration. Ingredients, equipment, cooking times, and results can vary. Use your judgment, follow food-safety practices, and make substitutions or adjustments appropriate to your needs.',
            'You are responsible for checking ingredients and labels for allergens, dietary requirements, and cross-contamination risks. Contact a qualified professional if you need medical or nutrition advice.',
          ],
        },
        {
          title: 'Content and permissions',
          content: [
            'Unless otherwise stated, BHOJEYORA’s original text, recipe presentation, design, and branding belong to BHOJEYORA or their respective rights holders. You may link to pages for personal, non-commercial purposes, but may not republish substantial content or images without prior permission.',
            'Photographs served by third-party providers remain subject to their own terms and licenses.',
          ],
        },
        {
          title: 'External services and availability',
          content: [
            'The site may rely on third-party services, including external image hosts. BHOJEYORA does not control those services or their availability. We may update, change, or remove site content and features over time.',
          ],
        },
        {
          title: 'Disclaimer and changes',
          content: [
            'BHOJEYORA is provided on an “as available” basis. To the extent allowed by applicable law, we do not guarantee that the website will always be uninterrupted, error-free, or suitable for every purpose.',
            'We may revise these terms as the website changes. We do not currently publish a public email address or contact form; see the Contact page for the current status.',
          ],
        },
      ]}
    />
  </>
);

export default TermsConditions;
