import React from 'react';
import InfoPageLayout from '../components/InfoPageLayout';

const PressMedia = () => (
  <InfoPageLayout
    title="Press & Media"
    intro="A quick introduction to BHOJEYORA for journalists, creators, and potential collaborators."
    sections={[
      {
        title: 'About BHOJEYORA',
        content: [
          'BHOJEYORA is a home for approachable vegetarian recipes, cooking inspiration, and practical kitchen guidance. Our collection highlights Indian favorites alongside dishes from cuisines around the world.',
          'We aim to make home cooking feel welcoming with clear recipe details, useful preparation information, and ideas for a variety of occasions.',
        ],
      },
      {
        title: 'Media and collaboration enquiries',
        content: [
          'For interview requests, editorial enquiries, partnerships, or other media questions, email hello@recipehub.com with “Press enquiry” in the subject line.',
          'Please include your publication or project, deadline, and the details of your request. We will respond as availability allows.',
        ],
      },
      {
        title: 'Use of BHOJEYORA materials',
        content: [
          'Please contact us before reproducing BHOJEYORA text, recipe instructions, photographs, or branding. A link or credit alone does not grant permission to republish material.',
          'BHOJEYORA does not currently provide a downloadable press kit. Please request any materials you need by email.',
        ],
      },
    ]}
  />
);

export default PressMedia;
