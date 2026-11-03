import InfoPageLayout from '../components/InfoPageLayout';
import PageMeta from '../components/PageMeta';

const EditorialPolicy = () => (
  <>
    <PageMeta
      title="Editorial Policy"
      path="/editorial-policy"
      description="BHOJEYORA's editorial standards for original vegetarian recipe content."
    />
    <InfoPageLayout
      title="Editorial Policy"
      intro="Our editorial standards are intended to make vegetarian cooking information clear, responsible, and useful."
      sections={[
        {
          title: 'Originality and accuracy',
          content: [
            'BHOJEYORA aims to publish original recipe writing and practical instructions. Recipe details should be reviewed against the actual preparation before publication; timings, yields, ingredients, and dietary labels should not be guessed.',
            'We do not publish reader ratings, testimonials, or nutrition facts unless they are supported by reliable, relevant information.',
          ],
        },
        {
          title: 'Vegetarian and eggless labeling',
          content: [
            'The site focuses on vegetarian recipes. Eggless labels should be used only when the recipe ingredients and method contain no egg. Ingredient labels and cross-contact conditions vary by product and kitchen.',
          ],
        },
        {
          title: 'Images and updates',
          content: [
            'Images should be original or used with appropriate permission or licensing, and meaningful images should have concise alternative text. Published pages should be corrected when material errors are identified.',
          ],
        },
        {
          title: 'Ratings and nutrition',
          content: [
            'BHOJEYORA does not display reader ratings, testimonials, or nutrition facts. Recipe details should be checked against the actual preparation before publication, and unverified claims should not be presented as fact.',
          ],
        },
      ]}
    />
  </>
);

export default EditorialPolicy;
