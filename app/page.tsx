"use client";

import { useState } from "react";
import { questions, results, PersonalityType } from "./quizData";

type QuizState = "start" | "quiz" | "result";

export default function Home() {
  const [quizState, setQuizState] = useState<QuizState>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<PersonalityType, number>>({
    boldExplorer: 0,
    smoothSipper: 0,
    cozyClassic: 0,
    adventurousSpirit: 0,
  });

  const handleStart = () => {
    setQuizState("quiz");
    setCurrentQuestion(0);
    setScores({
      boldExplorer: 0,
      smoothSipper: 0,
      cozyClassic: 0,
      adventurousSpirit: 0,
    });
  };

  const handleAnswer = (personality: PersonalityType) => {
    const newScores = {
      ...scores,
      [personality]: scores[personality] + 1,
    };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizState("result");
    }
  };

  const getResult = (): PersonalityType => {
    let maxScore = 0;
    let result: PersonalityType = "cozyClassic";

    (Object.keys(scores) as PersonalityType[]).forEach((key) => {
      if (scores[key] > maxScore) {
        maxScore = scores[key];
        result = key;
      }
    });

    return result;
  };

  // Start Screen
  if (quizState === "start") {
    return (
      <div className="quiz-container flex flex-col items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-md fade-in">
          <div className="text-6xl mb-6">☕</div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#5c4530" }}>
            Discover Your Coffee Personality
          </h1>
          <p className="text-lg mb-8" style={{ color: "#6b5a48" }}>
            Answer 6 quick questions and we&apos;ll find your perfect coffee match at Basecamp.
          </p>
          <button onClick={handleStart} className="start-btn">
            Start the Quiz
          </button>
          <p className="mt-6 text-sm" style={{ color: "#8b7a68" }}>
            Basecamp Rewards Members Only
          </p>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (quizState === "quiz") {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="quiz-container flex flex-col items-center min-h-screen px-4 py-8">
        <div className="w-full max-w-lg">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2" style={{ color: "#6b5a48" }}>
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="progress-container">
              <div className="progress-bar" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Question Card */}
          <div className="question-card p-6 md:p-8 fade-in" key={currentQuestion}>
            <h2 className="text-xl md:text-2xl font-bold mb-6" style={{ color: "#5c4530" }}>
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.answers.map((answer, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(answer.personality)}
                  className="answer-btn w-full"
                >
                  <span className="text-2xl">{answer.icon}</span>
                  <span className="text-base" style={{ color: "#3d2c1e" }}>
                    {answer.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  const resultType = getResult();
  const result = results[resultType];

  return (
    <div className="quiz-container flex flex-col items-center min-h-screen px-4 py-8">
      <div className="w-full max-w-lg fade-in">
        <div className="text-center mb-6">
          <p className="text-sm uppercase tracking-wide mb-2" style={{ color: "#8b7a68" }}>
            Your Coffee Personality Is
          </p>
        </div>

        <div className="result-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.image}
            alt={result.drink}
            className="result-image"
          />

          <div className="p-6 md:p-8">
            <h1
              className="text-2xl md:text-3xl font-bold mb-2"
              style={{ color: result.color }}
            >
              {result.name}
            </h1>
            <p className="text-lg italic mb-4" style={{ color: "#6b5a48" }}>
              &ldquo;{result.tagline}&rdquo;
            </p>

            <p className="mb-6" style={{ color: "#3d2c1e" }}>
              {result.description}
            </p>

            <div
              className="p-4 rounded-lg mb-6"
              style={{ backgroundColor: "rgba(139, 111, 78, 0.1)" }}
            >
              <h3 className="font-bold mb-1" style={{ color: "#5c4530" }}>
                Your Perfect Drink: {result.drink}
              </h3>
              <p className="text-sm" style={{ color: "#6b5a48" }}>
                {result.drinkDescription}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button onClick={handleStart} className="restart-btn">
                Take Quiz Again
              </button>
            </div>
          </div>
        </div>

        <p className="text-center mt-6 text-sm" style={{ color: "#8b7a68" }}>
          Show this to your barista for a personalized recommendation!
        </p>
      </div>
    </div>
  );
}
