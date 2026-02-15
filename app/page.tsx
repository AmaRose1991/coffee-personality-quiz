"use client";

import { useState } from "react";
import { questions, personalities, PersonalityType } from "./quizData";

type Screen = "welcome" | "quiz" | "results";

function calculateResult(answers: PersonalityType[]): PersonalityType {
  const tally: Record<PersonalityType, number> = {
    "Bold Adventurer": 0,
    "Sweet Enthusiast": 0,
    "Night Owl": 0,
    "Indulgent Treat": 0,
  };
  answers.forEach((a) => tally[a]++);

  let max: PersonalityType = "Bold Adventurer";
  for (const key in tally) {
    if (tally[key as PersonalityType] > tally[max]) {
      max = key as PersonalityType;
    }
  }
  return max;
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleStart = () => setScreen("quiz");

  const handleAnswer = (personality: PersonalityType, index: number) => {
    setSelectedAnswer(index);
    setTimeout(() => {
      const newAnswers = [...answers, personality];
      setAnswers(newAnswers);
      setSelectedAnswer(null);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setScreen("results");
      }
    }, 300);
  };

  const handleRetake = () => {
    setScreen("welcome");
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
  };

  const result = screen === "results" ? personalities[calculateResult(answers)] : null;

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="text-6xl mb-6">{"\u2615"}</div>
          <h1 className="text-4xl md:text-5xl font-bold text-warm-brown mb-4 font-heading leading-tight">
            What&#39;s Your Coffee Personality?
          </h1>
          <p className="text-lg text-muted mb-8 font-body">
            Answer 6 fun questions and discover the brew that matches your vibe.
          </p>
          <button
            onClick={handleStart}
            className="bg-accent hover:bg-accent-hover text-white font-body font-semibold text-lg px-8 py-4 rounded-full transition-colors shadow-md hover:shadow-lg"
          >
            Start Quiz
          </button>
          <p className="mt-6 text-sm text-muted">
            Brought to you by Basecamp Coffee
          </p>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === "quiz") {
    const q = questions[currentQuestion];
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-8">
        <div className="max-w-lg w-full">
          {/* Progress */}
          <div className="flex justify-center gap-2 mb-8">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i <= currentQuestion
                    ? "bg-accent w-8"
                    : "bg-accent-light w-6"
                }`}
              />
            ))}
          </div>

          {/* Question number */}
          <p className="text-center text-sm text-muted mb-2 font-body">
            Question {currentQuestion + 1} of {questions.length}
          </p>

          {/* Question */}
          <h2 className="text-2xl md:text-3xl font-bold text-warm-brown text-center mb-8 font-heading">
            {q.question}
          </h2>

          {/* Answer options */}
          <div className="flex flex-col gap-3">
            {q.answers.map((answer, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(answer.personality, i)}
                disabled={selectedAnswer !== null}
                className={`flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200 font-body ${
                  selectedAnswer === i
                    ? "border-accent bg-accent-light scale-[1.02]"
                    : "border-transparent bg-card-bg hover:border-accent/40 hover:shadow-md"
                } shadow-sm`}
              >
                <span className="text-2xl flex-shrink-0">{answer.icon}</span>
                <span className="text-foreground">{answer.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (screen === "results" && result) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-8">
        <div className="max-w-md w-full text-center">
          <p className="text-sm text-muted mb-2 font-body uppercase tracking-wide">
            Your coffee personality is...
          </p>

          <div className="rounded-2xl overflow-hidden mb-6 shadow-md">
            <img
              src={result.image}
              alt={result.coffee}
              className="w-full h-48 object-cover"
            />
          </div>

          <div className="text-5xl mb-3">{result.icon}</div>

          <h1 className="text-4xl md:text-5xl font-bold text-warm-brown mb-3 font-heading">
            {result.name}
          </h1>

          <p className="text-xl text-accent italic mb-6 font-body">
            &ldquo;{result.tagline}&rdquo;
          </p>

          <div className="bg-card-bg rounded-2xl p-6 shadow-sm mb-6">
            <p className="text-foreground mb-4 font-body leading-relaxed">
              {result.description}
            </p>
            <div className="border-t border-accent-light pt-4">
              <p className="text-sm text-muted mb-1 font-body">
                Your perfect brew
              </p>
              <p className="text-xl font-bold text-warm-brown font-heading">
                {result.coffee}
              </p>
            </div>
          </div>

          <button
            onClick={handleRetake}
            className="bg-accent hover:bg-accent-hover text-white font-body font-semibold px-8 py-3 rounded-full transition-colors shadow-md hover:shadow-lg"
          >
            Retake Quiz
          </button>

          <p className="mt-6 text-sm text-muted font-body">
            Basecamp Coffee Rewards
          </p>
        </div>
      </div>
    );
  }

  return null;
}
