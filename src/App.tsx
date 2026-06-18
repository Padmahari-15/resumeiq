import React, { useState, useEffect } from "react";
import { User, Session, AnalysisResult } from "./types";
import Navbar from "./components/Navbar";
import AuthScreen from "./components/AuthScreen";
import ApiKeyModal from "./components/ApiKeyModal";
import Dashboard from "./components/Dashboard";
import ResumeResults from "./components/ResumeResults";
import { Brain, Sparkles, RefreshCw, Key, ShieldAlert } from "lucide-react";

export default function App() {
  // Authentication states
  const [session, setSession] = useState<Session>({ isLoggedIn: false, user: null });
  
  // API Key config states
  const [userApiKey, setUserApiKey] = useState("");
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);

  // Analysis states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [selectedFileName, setSelectedFileName] = useState("");

  // Persist session and API keys on mount
  useEffect(() => {
    // Session restore
    const cachedSession = localStorage.getItem("resumeiq_session");
    if (cachedSession) {
      try {
        const parsed = JSON.parse(cachedSession) as User;
        setSession({ isLoggedIn: true, user: parsed });
      } catch (err) {
        console.error("Failed to restore session cache:", err);
      }
    }

    // Custom API Key restore
    const cachedKey = localStorage.getItem("resumeiq_gemini_key");
    if (cachedKey) {
      setUserApiKey(cachedKey);
    }
  }, []);

  const handleLoginSuccess = (user: User) => {
    setSession({ isLoggedIn: true, user });
    localStorage.setItem("resumeiq_session", JSON.stringify(user));
  };

  const handleLogout = () => {
    setSession({ isLoggedIn: false, user: null });
    localStorage.removeItem("resumeiq_session");
    // Clear temporary reports when logging out to keep it private
    setAnalysisResult(null);
    setAnalysisError(null);
  };

  const handleSaveApiKey = (key: string) => {
    setUserApiKey(key);
    if (key.trim()) {
      localStorage.setItem("resumeiq_gemini_key", key.trim());
    } else {
      localStorage.removeItem("resumeiq_gemini_key");
    }
  };

  const handleAnalyzeResume = async (
    resumeText: string,
    fileName: string,
    fileSize: string,
    jobDescription: string
  ) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    setSelectedFileName(fileName);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resumeText,
          fileName,
          fileSize,
          userKey: userApiKey,
          jobDescription,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "An unexpected error occurred during AI analysis.");
      }

      setAnalysisResult(data as AnalysisResult);
    } catch (err: any) {
      console.error("Analysis invocation error:", err);
      setAnalysisError(err.message || "Failed to parse analysis response from server.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleResetAnalysis = () => {
    setAnalysisResult(null);
    setAnalysisError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Dynamic Global Navigation Bar */}
      <Navbar
        user={session.user}
        onLogout={handleLogout}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        hasApiKey={!!userApiKey.trim()}
      />

      {/* Main viewport Container */}
      <main className="flex-grow">
        {!session.isLoggedIn ? (
          // Authenticating form card
          <AuthScreen onLoginSuccess={handleLoginSuccess} />
        ) : isAnalyzing ? (
          // Elegant animated loading spinner screen
          <div
            id="analysis-loading-view"
            className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8 space-y-6"
          >
            <div className="relative flex items-center justify-center">
              <div className="h-20 w-20 rounded-full border-4 border-slate-100 border-t-indigo-600 animate-spin" />
              <Brain className="h-8 w-8 text-indigo-600 absolute animate-pulse" />
            </div>
            
            <div className="space-y-2 animate-pulse">
              <h3 className="font-display font-bold text-xl text-slate-800">
                Analyzing your resume with AI...
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Evaluating keyword frequencies, bullet point formats, action verbs, and matching tech path metrics.
              </p>
            </div>

            <div className="bg-white/85 border border-slate-150 rounded-2xl p-4 text-[11px] text-slate-500 space-y-1 w-full max-w-sm shadow-sm select-none">
              <span className="font-semibold text-slate-700 block">AI Studio Optimization</span>
              <p>Querying Gemini 3.5 Flash context window for professional job recruiting heuristics.</p>
            </div>
          </div>
        ) : analysisResult ? (
          // Comprehensive ATS metrics reports screen
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <ResumeResults
              result={analysisResult}
              fileName={selectedFileName}
              onReset={handleResetAnalysis}
            />
          </div>
        ) : (
          // Core Drag-&-Drop Dashboard
          <div className="space-y-6">
            {analysisError && (
              <div className="max-w-5xl mx-auto px-4 mt-6">
                <div
                  id="dashboard-error-alert"
                  className="p-4 bg-red-50 text-red-800 border border-red-100 rounded-2xl flex items-start space-x-3 text-xs font-semibold shadow-sm animate-head-shake"
                >
                  <ShieldAlert className="h-5 w-5 text-red-600 mt-0.5 shrink-0" />
                  <div className="space-y-1">
                    <span className="font-bold text-red-900 block">AI Analysis Failed</span>
                    <p>{analysisError}</p>
                    <button
                      onClick={() => setIsApiKeyModalOpen(true)}
                      className="text-indigo-700 hover:text-indigo-800 underline font-extrabold mt-1.5 inline-flex items-center space-x-1"
                    >
                      <span>Check/Configure API Credentials</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            <Dashboard onAnalyze={handleAnalyzeResume} isAnalyzing={isAnalyzing} />
          </div>
        )}
      </main>

      {/* Settings Modal Overlay */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        onSave={handleSaveApiKey}
        currentKey={userApiKey}
      />

      {/* Styled minimalistic Footer */}
      <footer className="border-t border-slate-100 bg-white py-6 text-center text-[11px] text-slate-400 select-none">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 ResumeIQ AI. Built on Google Workspace & Cloud Run standards.</p>
          <div className="flex space-x-4">
            <span className="hover:text-indigo-600 transition cursor-help">Security Controls</span>
            <span>•</span>
            <span className="hover:text-indigo-600 transition cursor-help">Document Policies</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
