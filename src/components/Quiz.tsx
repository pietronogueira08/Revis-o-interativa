'use client';

import React, { useState } from 'react';
import { questions } from '../data/questions';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Heart, Sparkles } from 'lucide-react';

export default function Quiz() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const question = questions[currentIndex];
  const totalQuestions = questions.length;

  const handleStart = () => {
    setHasStarted(true);
  };

  const handleSelectAnswer = (answer: string) => {
    if (selectedAnswer) return; 
    
    setSelectedAnswer(answer);
    setShowExplanation(true);
    
    if (answer === question.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setIsFinished(true);
    setTimeout(() => setIsFinished(false), 50);
  };

  if (!hasStarted) {
    return (
      <div className="w-full max-w-2xl mx-auto glass-panel rounded-3xl p-8 md:p-12 text-center animate-slide-up relative overflow-hidden border-pink-500/30">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-400 to-rose-400" />
        <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-white">
          Pronta para arrasar em Bioquímica, meu amor?
        </h2>
        <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
          Preparei esse quiz com todo o carinho do mundo para te ajudar na sua revisão. 
          Sei o quanto você se esforça e tenho certeza absoluta que você vai gabaritar essa prova! 
          Respire fundo, confie em você, e vamos lá! ✨
        </p>
        <button
          onClick={handleStart}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold text-lg py-4 px-10 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(244,63,94,0.4)] hover:shadow-[0_0_30px_rgba(244,63,94,0.6)] hover:-translate-y-1 w-full sm:w-auto"
        >
          <Sparkles className="w-5 h-5" />
          Começar Agora!
        </button>
      </div>
    );
  }

  if (isFinished) {
    const percentage = Math.round((score / totalQuestions) * 100);
    let feedbackMessage = '';
    if (percentage >= 90) feedbackMessage = 'Uau, você destruiu! Você é muito inteligente, meu bem!';
    else if (percentage >= 70) feedbackMessage = 'Mandou muito bem, Soso! Tenho muito orgulho de você.';
    else if (percentage >= 50) feedbackMessage = 'Foi ótimo, vida! Vamos revisar só mais um pouquinho que o 10 vem.';
    else feedbackMessage = 'Não se preocupe, amor! Essa matéria é chatinha mesmo, mas sei que você é capaz de qualquer coisa!';

    return (
      <div className="w-full max-w-2xl mx-auto glass-panel rounded-3xl p-8 md:p-12 text-center animate-slide-up relative overflow-hidden border-pink-500/30">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-400 to-rose-400" />
        
        <Heart className="w-20 h-20 mx-auto text-pink-400 fill-pink-400 mb-6 animate-pulse" />
        <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-rose-400">Você terminou!</h2>
        <p className="text-xl text-slate-200 mb-8 font-medium">
          {feedbackMessage} <br/><br/>
          Independente da nota, eu te amo infinito e estarei sempre torcendo pelo seu sucesso! 🥰
        </p>
        
        <div className="flex justify-center items-center gap-4 sm:gap-6 mb-10">
          <div className="bg-slate-800/60 rounded-2xl p-6 border border-pink-500/20 w-32 sm:w-40">
            <p className="text-sm text-pink-300 mb-1">Pontuação</p>
            <p className="text-3xl sm:text-4xl font-bold text-white">{score}/{totalQuestions}</p>
          </div>
          <div className="bg-slate-800/60 rounded-2xl p-6 border border-pink-500/20 w-32 sm:w-40">
            <p className="text-sm text-pink-300 mb-1">Aproveitamento</p>
            <p className="text-3xl sm:text-4xl font-bold text-white">{percentage}%</p>
          </div>
        </div>

        <button
          onClick={handleRestart}
          className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        >
          <RotateCcw className="w-5 h-5" />
          Tentar Novamente
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in">
      <div className="flex justify-between items-end mb-6 px-2">
        <div>
          <span className="inline-block py-1 px-3 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold mb-2 border border-pink-500/30">
            {question.section} • Nível {question.difficulty}
          </span>
          <h2 className="text-slate-400 font-medium">Questão {currentIndex + 1} de {totalQuestions}</h2>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-400">Score</p>
          <p className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-rose-400">{score}</p>
        </div>
      </div>

      <div className="w-full h-2 bg-slate-800 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-500 ease-out"
          style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
        />
      </div>

      <div className="glass-panel rounded-3xl p-6 md:p-10 mb-6 relative border-pink-500/10 hover:border-pink-500/20 transition-colors">
        <h3 className="text-2xl font-medium text-white mb-8 leading-snug">
          {question.text}
        </h3>

        <div className="space-y-4">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === question.correctAnswer;
            
            let btnClass = "w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ";
            
            if (!showExplanation) {
              btnClass += "glass-button hover:-translate-y-1 hover:border-pink-400/50 hover:shadow-[0_0_15px_rgba(236,72,153,0.2)]";
            } else {
              if (isCorrect) {
                btnClass += "bg-emerald-500/20 border-emerald-500/50 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.2)]";
              } else if (isSelected && !isCorrect) {
                btnClass += "bg-red-500/20 border-red-500/50 text-red-100";
              } else {
                btnClass += "bg-slate-800/30 border-slate-700/50 opacity-50 cursor-not-allowed";
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleSelectAnswer(option)}
                disabled={showExplanation}
                className={btnClass}
              >
                <span className="text-lg">{option}</span>
                {showExplanation && isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0 ml-4 animate-slide-up" />}
                {showExplanation && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-red-400 flex-shrink-0 ml-4 animate-slide-up" />}
              </button>
            );
          })}
        </div>
      </div>

      {showExplanation && (
        <div className="glass-panel rounded-3xl p-6 md:p-8 animate-slide-up border-t-4 border-t-pink-500">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-pink-500/20 rounded-xl">
              <Sparkles className="w-6 h-6 text-pink-400" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-white mb-2">Explicação</h4>
              <p className="text-slate-300 leading-relaxed mb-6">
                {question.explanation}
              </p>
              
              <div className="flex justify-end">
                <button
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-[0_0_15px_rgba(244,63,94,0.4)] hover:shadow-[0_0_25px_rgba(244,63,94,0.6)] hover:-translate-y-1"
                >
                  {currentIndex < totalQuestions - 1 ? 'Próxima Questão' : 'Ver Resultado'}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
