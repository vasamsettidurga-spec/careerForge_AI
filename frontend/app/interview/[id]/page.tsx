'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStudent } from '@/lib/context/student-context';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ArrowLeft, Mic, Send, Sparkles, AlertCircle, ShieldAlert, Award, Clock } from 'lucide-react';

export default function InteractiveInterviewRoomPage() {
  const { updateSkillScore } = useStudent();
  const [currentQuestion, setCurrentQuestion] = useState(
    'Can you explain how connection pooling works in PostgreSQL and why it is important for high-concurrency Node.js microservices?'
  );
  const [difficulty, setDifficulty] = useState('Medium');
  const [testedSkill, setTestedSkill] = useState('PostgreSQL & Node.js Architecture');
  const [userAnswer, setUserAnswer] = useState('');
  const [conversation, setConversation] = useState<any[]>([]);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);

  const handleSubmitAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;

    setIsEvaluating(true);
    const textLen = userAnswer.split(' ').length;

    setTimeout(() => {
      setIsEvaluating(false);

      if (textLen < 15) {
        // Shallow response -> AI adapts follow-up & flags technical depth gap
        setFeedback({
          score: 55,
          comment: 'Your response was brief. Mention specific connection handle pooling mechanisms (e.g. pg-pool, max clients, idle timeouts).',
          adaptation: 'Follow-up triggered: Requesting specific mechanics.'
        });
        setCurrentQuestion(
          'That answer is quite brief. Can you elaborate on how connection pools prevent socket exhaustion under peak API requests?'
        );
        setDifficulty('Medium');
      } else {
        // Deep response -> AI adapts difficulty higher and updates skill score!
        setFeedback({
          score: 88,
          comment: 'Excellent technical depth! You accurately explained connection pooling, ACID compliance, and Node.js event-loop non-blocking I/O.',
          adaptation: 'Escalating difficulty level to HARD (System Design).'
        });
        setCurrentQuestion(
          'Great technical depth! Escalating difficulty: How would you design a distributed caching layer with Redis to protect PostgreSQL from read spikes?'
        );
        setDifficulty('Hard');
        setTestedSkill('Distributed Caching & System Design');
        updateSkillScore('PostgreSQL', 10);
        updateSkillScore('Node.js', 10);
      }

      setConversation(prev => [
        ...prev,
        { role: 'ai', text: currentQuestion },
        { role: 'user', text: userAnswer }
      ]);

      setUserAnswer('');
    }, 1200);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Link href="/interview" className="inline-flex items-center gap-2 text-xs text-blue-400 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Exit Interview Room
        </Link>

        {/* Adaptive Difficulty Gauge Pill */}
        <div className="flex items-center gap-3 bg-[#0B101D] px-4 py-2 rounded-xl border border-amber-500/30">
          <span className="text-xs text-gray-400 font-medium">Adaptive Engine Gauge:</span>
          <Badge variant={difficulty === 'Hard' ? 'rose' : 'amber'} className="text-xs font-bold uppercase">
            Difficulty: {difficulty}
          </Badge>
          <span className="text-xs text-gray-400 font-mono">Skill: {testedSkill}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Conversation Room */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-amber-500/20 bg-[#0A0E1A]">
            <CardHeader className="border-b border-[#1B2335]">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold text-gray-200 flex items-center gap-2">
                  <Mic className="w-4 h-4 text-amber-400" /> AI Technical Interviewer
                </CardTitle>
                {/* Audio wave mock visualizer */}
                <div className="flex items-center gap-1">
                  <span className="w-1 h-3 bg-amber-400 rounded animate-pulse" />
                  <span className="w-1 h-5 bg-amber-400 rounded animate-pulse delay-75" />
                  <span className="w-1 h-2 bg-amber-400 rounded animate-pulse delay-150" />
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 pt-4">
              {/* Question Prompter */}
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">
                  Current Question
                </span>
                <p className="text-sm font-semibold text-gray-100 leading-relaxed">
                  "{currentQuestion}"
                </p>
              </div>

              {/* Conversation Stream */}
              <div className="space-y-3 max-h-72 overflow-y-auto pr-2 text-xs">
                {conversation.map((msg, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-lg ${
                      msg.role === 'user'
                        ? 'bg-blue-600/15 border border-blue-500/30 ml-8 text-gray-200'
                        : 'bg-gray-800/60 border border-gray-700 mr-8 text-gray-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold block text-gray-400 mb-1">
                      {msg.role === 'user' ? 'Alex Kumar (You)' : 'AI Interviewer'}
                    </span>
                    <p>{msg.text}</p>
                  </div>
                ))}
              </div>

              {/* Answer Input Form */}
              <form onSubmit={handleSubmitAnswer} className="space-y-3 pt-2">
                <textarea
                  rows={4}
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Type your detailed response here... (Explain trade-offs, architecture, and technical mechanics)"
                  className="w-full px-3 py-2.5 rounded-xl bg-[#080B11] border border-[#1E273A] text-gray-100 text-xs focus:outline-none focus:border-amber-500 leading-relaxed"
                />

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full gap-2 font-semibold bg-amber-600 hover:bg-amber-500 shadow-amber-500/20"
                  disabled={isEvaluating}
                >
                  {isEvaluating ? (
                    <>Evaluating Answer & Adapting Engine...</>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Submit Answer to AI
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Live Evaluation & Feedback Panel */}
        <div className="space-y-6">
          <Card className="border-blue-500/20">
            <CardHeader>
              <CardTitle className="text-sm font-bold text-gray-200 flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-400" /> Real-time Feedback Rubric
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              {feedback ? (
                <div className="space-y-3">
                  <div className="p-3 rounded bg-blue-500/10 border border-blue-500/30 flex items-center justify-between">
                    <span className="text-gray-300 font-medium">Answer Evaluation:</span>
                    <span className="text-blue-400 font-bold text-sm">{feedback.score}%</span>
                  </div>

                  <p className="text-gray-300 leading-relaxed">{feedback.comment}</p>

                  <div className="p-2.5 rounded bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono text-[11px]">
                    ⚡ {feedback.adaptation}
                  </div>
                </div>
              ) : (
                <p className="text-gray-400 italic">
                  Submit an answer to receive instant evaluation metrics and trigger adaptive question selection.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
