'use client';

import React, { useState } from 'react';
import styles from './QuizApp.module.css';

interface Question {
  question: string;
  options: string[];
  answer: string;
}

export default function QuizApp() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  
  // Quiz State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError(null);
    setQuestions([]);
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setShowResults(false);

    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Terjadi kesalahan saat memuat kuis');
      }

      if (data.questions && Array.isArray(data.questions)) {
        setQuestions(data.questions);
      } else {
        throw new Error('Format data dari AI tidak valid');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (option: string) => {
    // Prevent changing answer once selected
    if (selectedOption) return;
    
    setSelectedOption(option);
    
    const currentQ = questions[currentIndex];
    if (option === currentQ.answer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setQuestions([]);
    setTopic('');
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className={`${styles.container} ${styles['animate-fade-in']}`}>
        <div className={styles.card}>
          <div className={styles.results}>
            <h2>Kuis Selesai!</h2>
            <p className={styles.message}>Topik: {topic}</p>
            <div className={styles.scoreCircle}>
              {score}/{questions.length}
            </div>
            <p className={styles.message}>
              {score === questions.length ? 'Luar Biasa! Pengetahuan Anda sangat solid.' : 
               score >= questions.length / 2 ? 'Kerja bagus! Anda menjawab sebagian besar dengan benar.' :
               'Terus belajar untuk meningkatkan pengetahuan Anda!'}
            </p>
            <button onClick={resetQuiz} className={`${styles.button} ${styles.resetBtn}`}>
              Buat Kuis Baru
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (questions.length > 0) {
    const currentQuestion = questions[currentIndex];
    const isAnswered = selectedOption !== null;
    const isCorrect = selectedOption === currentQuestion.answer;

    return (
      <div className={`${styles.container} ${styles['animate-fade-in']}`}>
        <div className={styles.progress}>
          <span>Pertanyaan {currentIndex + 1} dari {questions.length}</span>
          <span>Skor Sementara: {score}</span>
        </div>
        
        <div className={styles.card}>
          <h2 className={styles.question}>{currentQuestion.question}</h2>
          
          <div className={styles.options}>
            {currentQuestion.options.map((option, i) => {
              let optionClass = styles.optionBtn;
              
              if (isAnswered) {
                if (option === currentQuestion.answer) {
                  optionClass += ` ${styles.correct}`;
                } else if (option === selectedOption) {
                  optionClass += ` ${styles.incorrect}`;
                }
              }

              return (
                <button
                  key={i}
                  className={optionClass}
                  onClick={() => handleOptionSelect(option)}
                  disabled={isAnswered}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className={`${styles.feedback} ${isCorrect ? styles.correctFeedback : styles.incorrectFeedback} ${styles['animate-fade-in']}`}>
              {isCorrect ? '✨ Jawaban Benar!' : '❌ Jawaban Salah.'}
            </div>
          )}

          {isAnswered && (
            <button onClick={handleNext} className={`${styles.button} ${styles.nextBtn} ${styles['animate-fade-in']}`}>
              {currentIndex === questions.length - 1 ? 'Lihat Hasil Akhir' : 'Lanjut ke Soal Berikutnya'}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>99 Group Quiz System</h1>
        <p>Hasilkan kuis pengetahuan industri properti dalam hitungan detik menggunakan AI.</p>
      </div>

      <div className={styles.card}>
        {error && <div className={styles.error}>{error}</div>}
        
        <form onSubmit={handleGenerate} className={styles.formGroup}>
           <label htmlFor="topic" className={styles.label}>
             Masukkan Topik Kuis:
           </label>
           <input
             id="topic"
             type="text"
             value={topic}
             onChange={(e) => setTopic(e.target.value)}
             className={styles.input}
             placeholder="Contoh: Tren Teknologi dan Peran Ekosistem Digital PropTech"
             disabled={loading}
           />
           <button type="submit" className={styles.button} disabled={loading || !topic.trim()}>
             {loading ? 'Sedang Menyusun Kuis...' : 'Generate Kuis'}
           </button>
        </form>

        {loading && (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>AI sedang mencari literatur dan menyusun pertanyaan terbaik untuk topik ini...</p>
          </div>
        )}
      </div>
    </div>
  );
}
