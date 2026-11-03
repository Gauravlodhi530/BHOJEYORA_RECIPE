import React from 'react';
import { Link } from 'react-router-dom';
import InfoPageLayout from '../components/InfoPageLayout';
import PageMeta from '../components/PageMeta';

const PressMedia = () => (
  <>
    <PageMeta
      title="Press & Media"
      path="/press-media"
      description="Background information and material-use guidance for BHOJEYORA."
    />
    <InfoPageLayout
      title="Press & Media"
      intro="Background information about BHOJEYORA for journalists, creators, and potential collaborators."
      sections={[
        {
          title: 'About BHOJEYORA',
          content: [
            'BHOJEYORA is an independent publication focused on vegetarian cooking, including Indian dishes, global flavors, and eggless baking.',
            'The site aims to make home cooking easier to explore with clear recipe information and practical guidance.',
          ],
        },
        {
          title: 'Media and collaboration enquiries',
          content: [
            <>
              We do not currently publish a public email address or contact form. The{' '}
              <Link to="/contact" className="font-semibold text-hunter-green underline underline-offset-4">Contact page</Link>{' '}
              explains the current status.
            </>,
          ],
        },
        {
          title: 'Use of BHOJEYORA materials',
          content: [
            'Please obtain permission before reproducing BHOJEYORA text, recipe instructions, photographs, or branding. A link or credit alone does not grant permission to republish material.',
            'BHOJEYORA does not currently provide a downloadable press kit.',
          ],
        },
      ]}
    />
  </>
);

export default PressMedia;
