
'use client';

import { useState, useEffect } from 'react';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-recommendations';
import { getDestinationsByIds, type Destination } from '@/lib/destinations';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Loader2, Sparkles, PartyPopper, ChevronLeft } from 'lucide-react';
import { DestinationCard } from './destination-card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

type QuizState = 'answering' | 'loading' | 'results' | 'error';

type Answers = {
  [key: number]: string;
};

const questions = [
  {
    id: 1,
    question: 'What is your ideal vacation pace?',
    options: [
      { value: 'A', text: 'Action-packed and full of adventure.' },
      { value: 'B', text: 'Relaxing and rejuvenating with plenty of downtime.' },
      { value: 'C', text: 'A perfect mix of exploration and relaxation.' },
    ],
  },
  {
    id: 2,
    question: 'What kind of scenery are you dreaming of?',
    options: [
      { value: 'A', text: 'Pristine beaches and turquoise oceans.' },
      { value: 'B', text: 'Lush jungles, mountains, and wildlife.' },
      { value: 'C', text: 'Vibrant cities with rich history and culture.' },
      { value: 'D', text: 'Dramatic deserts and unique landscapes.' },
    ],
  },
  {
    id: 3,
    question: 'Who are you traveling with?',
    options: [
      { value: 'A', text: 'Solo, for some quality "me" time.' },
      { value: 'B', text: 'With my partner for a romantic getaway.' },
      { value: 'C', text: 'With my family, including children.' },
      { value: 'D', text: 'With a group of friends.' },
    ],
  },
  {
    id: 4,
    question: 'What\'s your priority for this trip?',
    options: [
      { value: 'A', text: 'Unparalleled luxury and exclusive service.' },
      { value: 'B', text: 'Immersive cultural experiences.' },
      { value: 'C', text: 'Wellness and spa treatments.' },
      { value: 'D', text: 'Outdoor activities like diving, hiking, or surfing.' },
    ],
  },
];

export function TravelStyleQuiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [quizState, setQuizState] = useState<QuizState>('answering');
  const [recommendedDestinations, setRecommendedDestinations] = useState<Destination[]>([]);
  const [personalizedDiscount, setPersonalizedDiscount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // CRITICAL FIX: This effect ensures that the component's internal answer state is cleared when the question changes.
  useEffect(() => {
    // When the question index changes, we explicitly clear the answer for the current question from the `answers` state object.
    // This ensures no radio button is pre-selected when the question loads.
    const newAnswers = { ...answers };
    delete newAnswers[currentQuestionIndex + 1];
    setAnswers(newAnswers);
  }, [currentQuestionIndex]);


  const handleAnswer = (questionId: number, answerValue: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answerValue }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };
  
  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setQuizState('loading');
    setError(null);

    const fullAnswers = questions.map(q => {
      const answerValue = answers[q.id];
      const answerText = q.options.find(opt => opt.value === answerValue)?.text || '';
      return `${q.question}: ${answerText}`;
    }).join('\n');

    try {
      const result = await getPersonalizedRecommendations({
        userPreferences: fullAnswers,
        browsingHistory: 'User completed the travel style quiz.',
      });

      if (!result || !result.recommendations || result.recommendations.length === 0) {
        throw new Error("Could not generate recommendations based on your answers. Please try again.");
      }
      
      const recommendedIds = result.recommendations.map(rec => rec.destinationId);
      const destinations = getDestinationsByIds(recommendedIds);

      // Create a personalized discount
      const baseDiscount = 5; // An extra 5% for completing the quiz
      const randomBonus = Math.floor(Math.random() * 6); // 0 to 5% bonus
      const totalDiscount = baseDiscount + randomBonus;
      setPersonalizedDiscount(totalDiscount);

      const discountedDestinations = destinations.map(dest => {
          const economyFlight = dest.flightOptions.find(f => f.class === 'Economy')!;
          const originalPackagePrice = dest.price + economyFlight.price;
          const newPrice = Math.round(originalPackagePrice * (1 - totalDiscount / 100));
          return {
              ...dest,
              price: newPrice, // This new price includes the AI quiz discount
          };
      });

      setRecommendedDestinations(discountedDestinations);
      setQuizState('results');

    } catch (e) {
      console.error(e);
      setError('Sorry, our AI expert is currently on a trip of its own. Please try again in a moment.');
      setQuizState('error');
    }
  };

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const currentQuestion = questions[currentQuestionIndex];
  const isAnswerSelected = !!answers[currentQuestion.id];

  if (quizState === 'loading') {
    return (
      <div className="text-center py-20">
        <Loader2 className="mx-auto h-16 w-16 text-primary animate-spin mb-6" />
        <h2 className="font-headline text-3xl font-bold">Analyzing Your Travel Style...</h2>
        <p className="text-foreground/70 text-lg mt-2">Our AI is curating the perfect destinations for you!</p>
      </div>
    );
  }

  if (quizState === 'error') {
    return (
        <div className="py-16">
            <Alert variant="destructive" className="max-w-lg mx-auto">
              <AlertTitle>Something Went Wrong</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
            <div className="text-center mt-6">
                <Button onClick={() => setQuizState('answering')}>Try Again</Button>
            </div>
        </div>
    );
  }

  if (quizState === 'results') {
    return (
      <div className="text-center">
        <PartyPopper className="mx-auto h-16 w-16 text-primary mb-4" />
        <h2 className="font-headline text-4xl font-bold">Your Personalized Recommendations</h2>
        <p className="text-foreground/70 text-lg mt-2">
            Based on your answers, we've found these perfect escapes for you.
        </p>
        <div className="my-8 p-6 rounded-lg bg-primary/10 border-2 border-dashed border-primary/30">
            <h3 className="font-bold text-primary text-2xl">
                Congratulations! You've unlocked an extra {personalizedDiscount}% discount!
            </h3>
            <p className="text-sm text-primary/80">This special discount has been applied to your recommended packages below.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {recommendedDestinations.map(dest => (
                <DestinationCard key={dest.id} destination={dest} />
            ))}
        </div>

        <Button onClick={() => { setCurrentQuestionIndex(0); setAnswers({}); setQuizState('answering'); }} className="mt-12" variant="outline">
          Retake the Quiz
        </Button>
      </div>
    );
  }


  return (
    <div>
      <Progress value={progress} className="mb-12 h-2 bg-primary/20" />
      <div>
        <h2 className="font-headline text-3xl md:text-4xl font-bold mb-8">
          {currentQuestion.id}. {currentQuestion.question}
        </h2>
        <RadioGroup
          onValueChange={(value) => handleAnswer(currentQuestion.id, value)}
          value={answers[currentQuestion.id] || ''}
          className="space-y-4"
        >
          {currentQuestion.options.map(option => (
            <div key={option.value} className="flex items-center">
              <RadioGroupItem value={option.value} id={`${currentQuestion.id}-${option.value}`} className="h-6 w-6 border-2" />
              <Label htmlFor={`${currentQuestion.id}-${option.value}`} className="ml-4 text-xl cursor-pointer hover:text-primary transition-colors">
                {option.text}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
      <div className="mt-12 flex justify-between items-center">
        {currentQuestionIndex > 0 ? (
          <Button onClick={handleBack} size="lg" variant="outline">
            <ChevronLeft className="mr-2 h-5 w-5" />
            Back
          </Button>
        ) : <div />}
        {currentQuestionIndex < questions.length - 1 ? (
          <Button onClick={handleNext} disabled={!isAnswerSelected} size="lg">
            Next
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={!isAnswerSelected} size="lg">
            <Sparkles className="mr-2 h-5 w-5" />
            Get My AI Recommendations
          </Button>
        )}
      </div>
    </div>
  );
}
