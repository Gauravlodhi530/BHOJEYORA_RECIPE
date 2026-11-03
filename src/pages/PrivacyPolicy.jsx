import React from 'react';
import { Link } from 'react-router-dom';
import InfoPageLayout from '../components/InfoPageLayout';
import PageMeta from '../components/PageMeta';

const PrivacyPolicy = () => (
  <>
    <PageMeta
      title="Privacy Policy"
      path="/privacy-policy"
      description="Read how BHOJEYORA handles information, third-party images, cookies, and advertising."
    />
    <InfoPageLayout
      title="Privacy Policy"
      intro="This policy explains what information may be processed when you visit and use BHOJEYORA."
      updated="This policy describes the current site. It should be reviewed whenever hosting, advertising, analytics, or other data practices change."
      sections={[
        {
          title: 'Information you provide',
          content: [
            'BHOJEYORA does not currently require an account or provide a newsletter signup, comment form, or public contact form. Recipe search and category filtering happen in your browser.',
            'We do not currently publish a public email address for enquiries. If a contact channel or data-collection feature is added, this policy will be updated to describe the information collected and how it is used.',
          ],
        },
        {
          title: 'Technical information and hosting',
          content: [
            'When you request a page, the hosting provider may process technical information such as your IP address, browser and device details, requested pages, and request time to deliver and protect the service. The provider determines the specific information and retention period under its configuration and policies.',
          ],
        },
        {
          title: 'Images and third-party services',
          content: [
            'Some recipe and category photographs are served by Unsplash. Your browser requests those images from Unsplash, which may receive technical request information. Review Unsplash’s privacy information for details about its handling of that data.',
          ],
        },
        {
          title: 'Cookies and advertising',
          content: [
            'The current website does not include account features, analytics tags, or advertising code. If advertising is added, third-party vendors such as Google may use cookies or similar technologies to serve, measure, and personalize ads. We will update this policy and provide any consent choices required for the regions where the site is available before enabling such advertising.',
            <>
              For information about Google’s advertising technologies and settings, see{' '}
              <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer" className="font-semibold text-hunter-green underline underline-offset-4">
                Google’s advertising policies
              </a>{' '}
              and{' '}
              <a href="https://myadcenter.google.com/" target="_blank" rel="noreferrer" className="font-semibold text-hunter-green underline underline-offset-4">
                My Ad Center
              </a>.
            </>,
          ],
        },
        {
          title: 'Your choices and contact',
          content: [
            'You can choose not to provide personal information and can block third-party image requests in your browser, though some images may then not appear. You can also manage cookies and site data through your browser settings.',
            <>
              Privacy rights depend on where you live. We do not currently publish a public email address or contact form; the{' '}
              <Link to="/contact" className="font-semibold text-hunter-green underline underline-offset-4">Contact page</Link>{' '}
              explains the current status.
            </>,
          ],
        },
      ]}
    />
  </>
);

export default PrivacyPolicy;
