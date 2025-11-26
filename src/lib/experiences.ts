import placeholderData from './placeholder-images.json';

export type Experience = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  image?: { imageUrl: string; description: string; imageHint: string };
};

const experiencesData: Omit<Experience, 'image'>[] = [
  {
    id: 'experience-1',
    title: 'Sailing with Dolphins in the Maldives',
    description: 'Charter a private yacht and glide alongside playful dolphins as the sun sets over the Indian Ocean. A magical encounter in a breathtaking setting.',
    imageId: 'maldives-dolphins',
  },
  {
    id: 'experience-2',
    title: 'Jungle Bubble Dome Escape in Thailand',
    description: 'Spend a night under the stars in a transparent Jungle Bubble Dome, observing rescued elephants in their natural habitat from the comfort of your luxury suite.',
    imageId: 'thailand-bubble-dome',
  },
  {
    id: 'experience-3',
    title: 'Desert Dining Under the Stars in Abu Dhabi',
    description: 'Journey into the vast Empty Quarter desert for a private, torch-lit dinner. Experience authentic Bedouin hospitality and cuisine in a truly unforgettable location.',
    imageId: 'uae-desert-dining',
  },
  {
    id: 'experience-4',
    title: 'Zambezi River Royal Livingstone Express',
    description: 'Step aboard a restored steam train for a journey of vintage elegance. Enjoy fine dining as you travel along the Zambezi River, with views of the spray from Victoria Falls.',
    imageId: 'zambia-train',
  }
];

export function getExperiences(): Experience[] {
    return experiencesData.map(exp => ({
        ...exp,
        image: placeholderData.placeholderImages.find(p => p.id === exp.imageId)
    }));
}
