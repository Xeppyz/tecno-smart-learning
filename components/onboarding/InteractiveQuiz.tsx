'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

interface InteractiveQuizProps {
  questions: QuizQuestion[]
  title?: string
  passingScore?: number
}

export function InteractiveQuiz({
  questions,
  title = 'Evaluación de Conocimientos',
  passingScore = 70,
}: InteractiveQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null))
  const [isFinished, setIsFinished] = useState(false)

  const handleSelect = (optionIndex: number) => {
    if (showResult) return
    setSelectedAnswer(optionIndex)
  }

  const handleConfirm = () => {
    if (selectedAnswer === null) return
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = selectedAnswer
    setAnswers(newAnswers)
    setShowResult(true)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setIsFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setAnswers(new Array(questions.length).fill(null))
    setIsFinished(false)
  }

  const correctCount = answers.filter(
    (a, i) => a === questions[i].correctIndex
  ).length
  const score = Math.round((correctCount / questions.length) * 100)
  const passed = score >= passingScore

  if (isFinished) {
    return (
      <div className="bg-card border border-border rounded-2xl p-8 text-center animate-scale-in">
        <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
          passed ? 'bg-green-100' : 'bg-red-100'
        }`}>
          {passed ? (
            <Trophy className="h-10 w-10 text-green-600" />
          ) : (
            <XCircle className="h-10 w-10 text-red-500" />
          )}
        </div>
        
        <h2 className="text-3xl font-bold text-primary mb-2">
          {passed ? '¡Felicitaciones!' : 'Sigue Practicando'}
        </h2>
        
        <p className="text-lg text-muted-foreground mb-6">
          {passed
            ? 'Has demostrado un excelente conocimiento en seguridad informática.'
            : 'Te recomendamos revisar el material y volver a intentarlo.'}
        </p>

        <div className="bg-muted rounded-xl p-6 mb-6 max-w-sm mx-auto">
          <div className="text-5xl font-bold gradient-text mb-2">{score}%</div>
          <p className="text-sm text-muted-foreground">
            {correctCount} de {questions.length} respuestas correctas
          </p>
          <div className="h-3 bg-background rounded-full mt-4 overflow-hidden">
            <div
              className={`h-full rounded-full progress-fill ${
                passed ? 'bg-gradient-to-r from-green-400 to-green-600' : 'bg-gradient-to-r from-red-400 to-red-600'
              }`}
              style={{ width: `${score}%` }}
            />
          </div>
        </div>

        {passed && (
          <div className="bg-gradient-to-br from-primary/10 to-blue-50 border-2 border-primary/30 rounded-xl p-6 mb-6 max-w-md mx-auto animate-pulse-glow">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Certificado de Completado</p>
            <h3 className="text-lg font-bold text-primary mb-1">Buenas Prácticas de Seguridad Informática</h3>
            <p className="text-sm text-muted-foreground">TECNO SMART LEARNING</p>
            <div className="mt-3 pt-3 border-t border-primary/20">
              <p className="text-xs text-muted-foreground">Puntuación: {score}% — {new Date().toLocaleDateString('es-HN')}</p>
            </div>
          </div>
        )}

        <Button onClick={handleRestart} variant="outline" size="lg" className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Reintentar Quiz
        </Button>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const isCorrect = selectedAnswer === question.correctIndex

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-blue-700 p-6 text-white">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold">{title}</h2>
          <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
            {currentQuestion + 1} / {questions.length}
          </span>
        </div>
        <div className="h-2 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white/80 rounded-full progress-fill"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">
          {question.question}
        </h3>

        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => {
            let className = 'quiz-option flex items-center gap-3 p-4 rounded-xl border-2 border-border'
            
            if (showResult) {
              if (index === question.correctIndex) {
                className = 'quiz-option correct flex items-center gap-3 p-4 rounded-xl border-2'
              } else if (index === selectedAnswer && !isCorrect) {
                className = 'quiz-option incorrect flex items-center gap-3 p-4 rounded-xl border-2'
              }
            } else if (selectedAnswer === index) {
              className = 'quiz-option selected flex items-center gap-3 p-4 rounded-xl border-2'
            }

            return (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                className={className}
                disabled={showResult}
              >
                <span className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                  showResult && index === question.correctIndex
                    ? 'bg-green-500 border-green-500 text-white'
                    : showResult && index === selectedAnswer && !isCorrect
                    ? 'bg-red-500 border-red-500 text-white'
                    : selectedAnswer === index
                    ? 'bg-primary border-primary text-primary-foreground'
                    : 'border-muted-foreground/30 text-muted-foreground'
                }`}>
                  {showResult && index === question.correctIndex ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : showResult && index === selectedAnswer && !isCorrect ? (
                    <XCircle className="h-5 w-5" />
                  ) : (
                    String.fromCharCode(65 + index)
                  )}
                </span>
                <span className="text-left">{option}</span>
              </button>
            )
          })}
        </div>

        {/* Explanation */}
        {showResult && (
          <div className={`p-4 rounded-xl mb-6 animate-fade-in-up ${
            isCorrect
              ? 'bg-green-50 border border-green-200'
              : 'bg-red-50 border border-red-200'
          }`}>
            <p className={`text-sm font-semibold mb-1 ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
              {isCorrect ? '✅ ¡Correcto!' : '❌ Incorrecto'}
            </p>
            <p className="text-sm text-muted-foreground">{question.explanation}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3">
          {!showResult ? (
            <Button
              onClick={handleConfirm}
              disabled={selectedAnswer === null}
              className="gap-2"
            >
              Confirmar Respuesta
            </Button>
          ) : (
            <Button onClick={handleNext} className="gap-2">
              {currentQuestion < questions.length - 1 ? (
                <>
                  Siguiente Pregunta
                  <ArrowRight className="h-4 w-4" />
                </>
              ) : (
                'Ver Resultados'
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
