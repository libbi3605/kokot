import placeholderData from './placeholder-images.json';

export type Experience = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  destinationSlug: string; // Links the experience to a destination
  image?: { imageUrl: string; description: string; imageHint: string };
};

const experiencesData: Omit<Experience, 'image'>[] = [
  {
    id: 'experience-1',
    title: 'Sailing with Dolphins in the Maldives',
    description: 'Charter a private yacht and glide alongside playful dolphins as the sun sets over the Indian Ocean. A magical encounter in a breathtaking setting.',
    imageId: 'maldives-dolphins',
    destinationSlug: 'anantara-kihavah-maldives-villas'
  },
  {
    id: 'experience-2',
    title: 'Jungle Bubble Dome Escape in Thailand',
    description: 'Spend a night under the stars in a transparent Jungle Bubble Dome, observing rescued elephants in their natural habitat from the comfort of your luxury suite.',
    imageId: 'thailand-bubble-dome',
    destinationSlug: 'anantara-golden-triangle-elephant-camp'
  },
  {
    id: 'experience-3',
    title: 'Desert Dining Under the Stars in Abu Dhabi',
    description: 'Journey into the vast Empty Quarter desert for a private, torch-lit dinner. Experience authentic Bedouin hospitality and cuisine in a truly unforgettable location.',
    imageId: 'uae-desert-dining',
    destinationSlug: 'qasr-al-sarab-desert-resort-by-anantara'
  },
  {
    id: 'experience-4',
    title: 'Victoria Falls & Zambezi River Cruise',
    description: 'Stay just steps from the magnificent Victoria Falls and experience a magical sunset cruise on the Zambezi, spotting wildlife along the banks.',
    imageId: 'zambia-train',
    destinationSlug: 'the-royal-livingstone-victoria-falls-zambia-hotel-by-anantara'
  }
];

export function getExperiences(): Experience[] {
    return experiencesData.map(exp => ({
        ...exp,
        image: placeholderData.placeholderImages.find(p => p.id === exp.imageId)
    }));
}
