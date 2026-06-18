import React from "react";
import { User } from "../types";
import { LogOut, Key, Brain, Settings } from "lucide-react";

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onOpenApiKeyModal: () => void;
  hasApiKey: boolean;
}

export default function Navbar({ user, onLogout, onOpenApiKeyModal, hasApiKey }: NavbarProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav id="app-navbar" className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 text-white p-2.5 rounded-xl shadow-md flex items-center justify-center">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 bg-clip-text text-transparent">
              ResumeIQ
            </span>
            <span className="hidden sm:inline-block ml-2 text-[10px] uppercase tracking-widest font-mono font-medium px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-full">
              ATS Pro
            </span>
          </div>
        </div>

        {/* User Stats & Navigation */}
        {user ? (
          <div className="flex items-center space-x-4 sm:space-x-6">
            {/* API Key Status Badge */}
            <button
              onClick={onOpenApiKeyModal}
              id="set-api-key-btn"
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border transition-all text-xs font-medium cursor-pointer ${
                hasApiKey
                  ? "bg-emerald-50 border-emerald-100 text-emerald-700 hover:bg-emerald-100"
                  : "bg-amber-50 border-amber-100 text-amber-700 hover:bg-amber-100"
              }`}
            >
              <Key className="h-3.5 w-3.5" />
              <span className="hidden md:inline">
                {hasApiKey ? "Gemini Active" : "Key Required"}
              </span>
              <span className="h-2 w-2 rounded-full bg-current animate-pulse inline-block" />
            </button>

            {/* Settings Gear Icon */}
            <button
              onClick={onOpenApiKeyModal}
              id="nav-settings-gear"
              className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200 cursor-pointer"
              title="API Key Configuration Settings"
            >
              <Settings className="h-5 w-5 animate-[spin_8s_linear_infinite]" />
            </button>

            {/* Profile Avatar / Basic Details */}
            <div className="flex items-center space-x-3 border-l border-slate-100 pl-4 sm:pl-6">
              <div className="hidden md:flex flex-col text-right">
                <span className="text-sm font-semibold text-slate-800 leading-tight">
                  {user.name}
                </span>
                <span className="text-xs text-slate-500 leading-tight">
                  {user.email}
                </span>
              </div>
              <div
                title={`${user.name} (${user.email})`}
                className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-500 text-white font-medium text-xs flex items-center justify-center shadow-sm select-none border border-white"
              >
                {getInitials(user.name)}
              </div>
            </div>

            {/* Logout Action */}
            <button
              onClick={onLogout}
              id="logout-btn"
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 cursor-pointer"
              title="Logout session"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenApiKeyModal}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                hasApiKey
                  ? "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-100"
                  : "bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200"
              }`}
            >
              <Key className="h-3.5 w-3.5" />
              <span>{hasApiKey ? "Configure API Key" : "Set API Key"}</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
