import React, { useState, useEffect } from "react";
import { Key, X, AlertTriangle, Eye, EyeOff, CheckCircle, ExternalLink } from "lucide-react";

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (key: string) => void;
  currentKey: string;
}

export default function ApiKeyModal({ isOpen, onClose, onSave, currentKey }: ApiKeyModalProps) {
  const [keyInput, setKeyInput] = useState(currentKey);
  const [showKey, setShowKey] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    setKeyInput(currentKey);
  }, [currentKey, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyInput.trim()) {
      setFeedback("Please enter a valid key or clear it.");
      return;
    }
    onSave(keyInput.trim());
    setFeedback("API Key saved successfully! Your browser's localStorage will store it securely.");
    setTimeout(() => {
      setFeedback(null);
      onClose();
    }, 1500);
  };

  const handleClear = () => {
    onSave("");
    setKeyInput("");
    setFeedback("API Key removed from browser storage.");
    setTimeout(() => setFeedback(null), 1500);
  };

  return (
    <div id="api-key-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in animate-duration-150">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-100/80 overflow-hidden relative flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 p-5 bg-slate-50/50">
          <div className="flex items-center space-x-2">
            <div className="bg-amber-100 text-amber-700 p-2 rounded-lg">
              <Key className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">
                Gemini API Configuration
              </h3>
              <p className="text-[11px] text-slate-500">
                Manage your credentials for AI resume analysis
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-lg transition-all"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="bg-amber-50/50 border border-amber-100/80 rounded-xl p-4 flex items-start space-x-3 text-xs">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-slate-600 space-y-1">
              <span className="font-semibold text-amber-900 block">Personal Key Storage</span>
              <p>
                An API key is required to analyze resumes. The key remains on the client under browser storage, or is automatically resolved if loaded on our servers.
              </p>
              <a
                href="https://aistudio.google.com/"
                target="_blank"
                referrerPolicy="no-referrer"
                className="inline-flex items-center space-x-1 text-indigo-600 font-medium hover:underline pt-1.5"
              >
                <span>Get a free key from Google AI Studio</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 block">
              Gemini API Key
            </label>
            <div className="relative flex items-center">
              <input
                type={showKey ? "text" : "password"}
                placeholder="AIzaSy..."
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                className="w-full pl-3 pr-10 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-all font-mono tracking-tight"
                required
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 text-slate-400 hover:text-slate-600 transition-all p-1"
                title={showKey ? "Hide key" : "Show key"}
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {feedback && (
            <div
              className={`p-3 rounded-xl flex items-center space-x-2 text-xs font-medium ${
                feedback.includes("success") || feedback.includes("saved")
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                  : "bg-amber-50 text-amber-700 border border-amber-100"
              }`}
            >
              <CheckCircle className="h-4 w-4 text-current shrink-0" />
              <span>{feedback}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            {currentKey ? (
              <button
                type="button"
                onClick={handleClear}
                className="px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
              >
                Clear Saved Key
              </button>
            ) : (
              <div />
            )}
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold hover:bg-slate-50 border border-slate-200 text-slate-600 rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm transition-all cursor-pointer"
              >
                Save key
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
