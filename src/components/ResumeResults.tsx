import React from "react";
import { AnalysisResult } from "../types";
import {
  CheckCircle2,
  AlertTriangle,
  Award,
  BookOpen,
  Compass,
  FileText,
  RefreshCw,
  Sparkles,
  Layers,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

interface ResumeResultsProps {
  result: AnalysisResult;
  fileName: string;
  onReset: () => void;
}

export default function ResumeResults({ result, fileName, onReset }: ResumeResultsProps) {
  // SVG Circular metrics variables
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (result.score / 100) * circumference;

  // Score description color styles
  const getScoreColor = (score: number) => {
    if (score >= 80) return { text: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", badge: "bg-emerald-500", raw: "emerald" };
    if (score >= 60) return { text: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", badge: "bg-amber-500", raw: "amber" };
    return { text: "text-rose-600", bg: "bg-rose-50", border: "border-rose-200", badge: "bg-rose-500", raw: "rose" };
  };

  const scoreStyle = getScoreColor(result.score);

  return (
    <div id="analysis-results-section" className="space-y-8 animate-fade-in animate-duration-300">
      
      {/* Visual Identity Hero Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-900 to-slate-900 px-6 sm:px-8 py-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-slate-200">
              <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
              <span>AI Evaluation Complete</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
              ATS Performance Report
            </h2>
            <p className="text-slate-300 text-sm max-w-xl">
              Analyzed file: <span className="font-mono text-xs bg-black/20 text-indigo-200 px-2 py-0.5 rounded border border-white/5">{fileName}</span>
            </p>
          </div>

          <button
            onClick={onReset}
            className="flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-md border border-indigo-500 hover:border-indigo-600 transition cursor-pointer shrink-0"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Analyze Another Resume</span>
          </button>
        </div>

        {/* Core Scores Bento Section */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6 border-b border-slate-100">
          
          {/* ATS Score Gauge Card */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100/80 flex flex-col items-center justify-center text-center">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 block">
              Core ATS Score
            </span>
            <div className="relative flex items-center justify-center">
              {/* Circular Gauge SVG */}
              <svg className="h-36 w-36 transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  className="stroke-slate-200"
                  strokeWidth="10"
                  fill="transparent"
                />
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  className={`transition-all duration-1000 ease-out ${
                    result.score >= 80
                      ? "stroke-emerald-500"
                      : result.score >= 60
                      ? "stroke-amber-500"
                      : "stroke-rose-500"
                  }`}
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute text-center">
                <span className="font-display font-bold text-4xl text-slate-800 leading-none">
                  {result.score}
                </span>
                <span className="text-slate-400 text-xs block mt-0.5">/ 100</span>
              </div>
            </div>

            <div className="mt-5 w-full">
              <span className={`inline-block w-full py-1.5 px-3 rounded-xl text-xs font-bold border text-center ${scoreStyle.bg} ${scoreStyle.border} ${scoreStyle.text}`}>
                {result.score >= 80 ? "Highly Optimized" : result.score >= 60 ? "Requires Tuning" : "Needs Rewrite"}
              </span>
            </div>
          </div>

          {/* Job Match Rate Card */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Target Match Rate
                </span>
                <TrendingUp className="h-4 w-4 text-slate-400" />
              </div>
              <h3 className="text-3xl font-bold text-slate-800 tracking-tight">
                {result.matchRate}%
              </h3>
              <p className="text-xs text-slate-500 mt-2">
                A higher match rate suggests the document conforms well to the expected standards in the requested technical job sector.
              </p>
            </div>

            {/* Performance status bar */}
            <div className="mt-4">
              <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-2.5 rounded-full transition-all duration-1000"
                  style={{ width: `${result.matchRate}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1.5 font-medium text-right">
                Competitive Standard (Need 75%+)
              </p>
            </div>
          </div>

          {/* Executive Summary Card */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Executive Summary
                </span>
                <Award className="h-4 w-4 text-indigo-500" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans line-clamp-6">
                {result.summary}
              </p>
            </div>
            <div className="text-[10px] mt-2 text-indigo-600 font-semibold flex items-center space-x-1">
              <span>Optimized evaluation metric</span>
            </div>
          </div>

        </div>

        {/* Strengths & Weaknesses Panel */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-slate-100">
          
          {/* Strengths */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <div className="bg-emerald-100 text-emerald-700 p-1.5 rounded-lg">
                <CheckCircle2 className="h-4.5 w-4.5" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">
                Key Strengths & Competencies
              </h3>
            </div>
            <ul className="space-y-3">
              {result.strengths.map((str, idx) => (
                <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-600">
                  <span className="h-5 w-5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                    ✓
                  </span>
                  <span className="leading-relaxed mt-0.5">{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <div className="bg-rose-100 text-rose-700 p-1.5 rounded-lg">
                <AlertTriangle className="h-4.5 w-4.5" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">
                Identified Gaps & Weaknesses
              </h3>
            </div>
            <ul className="space-y-3">
              {result.weaknesses.map((weak, idx) => (
                <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-600">
                  <span className="h-5 w-5 rounded-full bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                    ⚠
                  </span>
                  <span className="leading-relaxed mt-0.5">{weak}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Detailed Recommendations & Step Actions */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
            <div className="bg-indigo-100 text-indigo-700 p-1.5 rounded-lg">
              <BookOpen className="h-4.5 w-4.5" />
            </div>
            <h3 className="text-sm font-bold text-slate-800">
              Step-by-Step Actionable Optimization
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.recommendations.map((rec, idx) => (
              <div
                key={idx}
                className="p-4 bg-slate-50 border border-slate-100/80 rounded-xl hover:bg-slate-100/50 transition-all text-xs text-slate-600 space-y-1.5 relative overflow-hidden"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full">
                    Action {idx + 1}
                  </span>
                </div>
                <p className="leading-relaxed font-medium text-slate-700">{rec}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Keywords Optimization Grid Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Keywords Found block */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-md p-6 space-y-4">
          <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
            <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Located Keywords & Skills
              </h3>
              <p className="text-[10px] text-slate-500">
                Skills identified and matched inside your resume
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {result.keywordsFound.length > 0 ? (
              result.keywordsFound.map((kw, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-emerald-50/80 hover:bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg px-2.5 py-1 font-medium transition cursor-default"
                >
                  {kw}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">No strong matches scanned.</span>
            )}
          </div>
        </div>

        {/* Keywords Missing block */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-md p-6 space-y-4">
          <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
            <div className="h-8 w-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Missing Essential Keywords
              </h3>
              <p className="text-[10px] text-slate-500">
                Target industry headers you should integrate to pass ATS parsers
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {result.keywordsMissing.length > 0 ? (
              result.keywordsMissing.map((kw, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-rose-50/80 hover:bg-rose-50 text-rose-700 border border-rose-100 rounded-lg px-2.5 py-1 font-medium transition cursor-default"
                >
                  +{kw}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic font-medium">None are missing! Stellar performance.</span>
            )}
          </div>
        </div>

      </div>

      {/* Formatting Tips & Career Trajectories Container */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-md p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Style and Parsing Formatting warnings */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
            <div className="h-8 w-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Layers className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                ATS Layout & Formatting Tips
              </h3>
              <p className="text-[10px] text-slate-500">
                Prevent optical scanning failures and spacing bugs
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {result.formattingTips.map((tip, idx) => (
              <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-600">
                <ChevronRight className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Matching Job Positions block */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
            <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Compass className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Suggested Career Paths
              </h3>
              <p className="text-[10px] text-slate-500">
                Positions this document exhibits standard qualification for
              </p>
            </div>
          </div>
          <div className="space-y-3 pt-1">
            {result.suggestedRoles.map((role, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-150/60"
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <div className="h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                  <span className="text-xs font-semibold text-slate-700 truncate">{role}</span>
                </div>
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400 shrink-0">
                  Sector match
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
