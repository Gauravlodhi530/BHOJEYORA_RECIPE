import InfoPageLayout from '../components/InfoPageLayout';
import PageMeta from '../components/PageMeta';

const Disclaimer = () => (
  <>
    <PageMeta
      title="Disclaimer"
      path="/disclaimer"
      description="Important information about recipe content, food safety, and third-party material on BHOJEYORA."
    />
    <InfoPageLayout
      title="Disclaimer"
      intro="Read this information before relying on recipe or other editorial content on BHOJEYORA."
      sections={[
        {
          title: 'Recipes and cooking results',
          content: [
            'Recipes are intended for general cooking information and inspiration. Ingredients, equipment, measurements, cooking conditions, and results can vary. Follow appropriate food-safety practices and use your judgment.',
            'Check product labels and ingredients for allergens, dietary requirements, and cross-contact risks. BHOJEYORA does not provide medical, nutrition, or other professional advice.',
          ],
        },
        {
          title: 'Accuracy and availability',
          content: [
            'We aim to make published information clear and useful, but do not guarantee that every detail is complete, current, or suitable for every kitchen or dietary need. Content and website availability may change.',
          ],
        },
        {
          title: 'External services',
          content: [
            'The site may request images and fonts from third-party services. BHOJEYORA does not control their availability, content, or privacy practices; consult those providers for details.',
          ],
        },
      ]}
    />
  </>
);

export default Disclaimer;
