'use client';

import React, { useState } from 'react';
import { questions, Question } from '../data/questions';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Heart, Sparkles, BookOpen, Stethoscope, Microscope } from 'lucide-react';

export default function Quiz() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<'Básico' | 'Intermediário' | 'Avançado' | null>(null);
  const [filteredQuestions, setFilteredQuestions] = useState<Question[]>([]);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const totalQuestions = filteredQuestions.length;
  const question = filteredQuestions[currentIndex];

  const handleStart = (difficulty: 'Básico' | 'Intermediário' | 'Avançado') => {
    // Randomize slightly or just filter by difficulty
    const qList = questions.filter(q => q.difficulty === difficulty);
    setFilteredQuestions(qList);
    setSelectedDifficulty(difficulty);
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setIsFinished(false);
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
    setSelectedDifficulty(null);
    setIsFinished(false);
  };

  // TELA INICIAL: Escolha do Nível
  if (!selectedDifficulty) {
    return (
      <div className="w-full max-w-2xl mx-auto glass-panel rounded-3xl p-8 md:p-12 text-center animate-slide-up relative overflow-hidden border-pink-500/30">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-400 to-rose-400" />
        <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-white">
          Pronta para arrasar em Bioquímica, meu amor?
        </h2>
        <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
          Preparei esse quiz com todo o carinho do mundo para te ajudar na sua revisão. 
          Selecione o nível de hoje. Tem até casos clínicos para você treinar! ✨
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => handleStart('Básico')}
            className="flex flex-col items-center justify-center p-6 bg-slate-800/50 hover:bg-slate-700/60 border border-emerald-500/30 hover:border-emerald-500/60 rounded-2xl transition-all hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
          >
            <BookOpen className="w-10 h-10 text-emerald-400 mb-3" />
            <span className="font-bold text-white text-lg mb-1">Básico</span>
            <span className="text-xs text-slate-400">Conceitos Essenciais</span>
          </button>

          <button
            onClick={() => handleStart('Intermediário')}
            className="flex flex-col items-center justify-center p-6 bg-slate-800/50 hover:bg-slate-700/60 border border-blue-500/30 hover:border-blue-500/60 rounded-2xl transition-all hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
          >
            <Microscope className="w-10 h-10 text-blue-400 mb-3" />
            <span className="font-bold text-white text-lg mb-1">Intermediário</span>
            <span className="text-xs text-slate-400">Aplicações Reais</span>
          </button>

          <button
            onClick={() => handleStart('Avançado')}
            className="flex flex-col items-center justify-center p-6 bg-slate-800/50 hover:bg-slate-700/60 border border-purple-500/30 hover:border-purple-500/60 rounded-2xl transition-all hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] relative overflow-hidden"
          >
            <Stethoscope className="w-10 h-10 text-purple-400 mb-3" />
            <span className="font-bold text-white text-lg mb-1">Avançado</span>
            <span className="text-xs text-purple-300 font-semibold bg-purple-500/20 px-2 py-1 rounded-full mt-1">Casos Clínicos</span>
          </button>
        </div>
      </div>
    );
  }

  // TELA FINAL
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
          Voltar aos Níveis
        </button>
      </div>
    );
  }

  // TELA DO QUIZ (PERGUNTAS)
  if (!question) return null; // Safe guard

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in">
      <div className="flex justify-between items-end mb-6 px-2">
        <div>
          <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold mb-2 border border-pink-500/30">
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
        <h3 className="text-2xl font-medium text-white mb-8 leading-relaxed">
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
            <div className="p-3 bg-pink-500/20 rounded-xl mt-1">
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
