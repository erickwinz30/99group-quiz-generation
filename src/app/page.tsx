import QuizApp from '@/components/QuizApp/QuizApp';

export const metadata = {
  title: '99 Group | Automated Quiz System',
  description: 'AI-generated property industry quizzes for 99 Group employees.',
};

export default function Home() {
  return (
    <main>
      <QuizApp />
    </main>
  );
}
