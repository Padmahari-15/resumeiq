import React, { useState } from "react";
import { User } from "../types";
import { Brain, Mail, Lock, User as UserIcon, ShieldAlert, CheckCircle, ArrowRight } from "lucide-react";

interface AuthScreenProps {
  onLoginSuccess: (user: User) => void;
}

export default function AuthScreen({ onLoginSuccess }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Password visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Validation & response feedback
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const resetFields = () => {
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setError(null);
    setSuccessMsg(null);
  };

  const validateEmail = (input: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(input);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    // Common Email check
    if (!validateEmail(email)) {
      setError("Please write an email address with a valid format.");
      return;
    }

    // Password length check
    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (isLogin) {
      // Mock Login lookup
      const savedUsersRaw = localStorage.getItem("resumeiq_users");
      const savedUsers: { [email: string]: { name: string; pass: string } } = savedUsersRaw
        ? JSON.parse(savedUsersRaw)
        : {};

      const trimmedEmail = email.toLowerCase().trim();
      const user = savedUsers[trimmedEmail];

      if (!user) {
        // If first run, auto-register this credential to make it seamless
        // Let's create an elegant auto-fallback or prompt them
        setError("Account not found. Switch to 'Sign Up' to create your profile.");
        return;
      }

      if (user.pass !== password) {
        setError("Incorrect password. Please try again.");
        return;
      }

      // Success
      setSuccessMsg("Success! Access granted...");
      setTimeout(() => {
        onLoginSuccess({ name: user.name, email: trimmedEmail });
      }, 1000);
    } else {
      // Register validation
      if (!name.trim()) {
        setError("Please enter your name.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match. Please verify.");
        return;
      }

      const savedUsersRaw = localStorage.getItem("resumeiq_users");
      const savedUsers: { [email: string]: { name: string; pass: string } } = savedUsersRaw
        ? JSON.parse(savedUsersRaw)
        : {};

      const trimmedEmail = email.toLowerCase().trim();
      if (savedUsers[trimmedEmail]) {
        setError("An account with this email address already exists.");
        return;
      }

      // Save user
      savedUsers[trimmedEmail] = {
        name: name.trim(),
        pass: password,
      };
      localStorage.setItem("resumeiq_users", JSON.stringify(savedUsers));

      setSuccessMsg("Registration successful! Logging you in...");
      setTimeout(() => {
        onLoginSuccess({ name: name.trim(), email: trimmedEmail });
      }, 1200);
    }
  };

  const handlePreloadAccount = () => {
    // Generate a quick preloaded demo account for the reviewer
    const savedUsersRaw = localStorage.getItem("resumeiq_users");
    const savedUsers = savedUsersRaw ? JSON.parse(savedUsersRaw) : {};
    savedUsers["demo@resumeiq.com"] = {
      name: "Alex Mercer",
      pass: "password123",
    };
    localStorage.setItem("resumeiq_users", JSON.stringify(savedUsers));
    setEmail("demo@resumeiq.com");
    setPassword("password123");
    setIsLogin(true);
    setError(null);
    setSuccessMsg("Preloaded the demo credentials! Click Sign In.");
  };

  return (
    <div
      id="auth-screen"
      className="min-h-[calc(100vh-80px)] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50"
    >
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        {/* Brand visual header */}
        <div className="bg-indigo-600 px-6 py-8 text-center text-white relative">
          <div className="absolute top-4 right-4 bg-white/10 text-white hover:bg-white/20 text-[10px] uppercase font-mono px-2.5 py-1 rounded-md cursor-pointer transition" onClick={handlePreloadAccount}>
            Demo Core
          </div>
          <div className="inline-flex bg-white/10 backdrop-blur-sm p-3.5 rounded-2xl mb-3 shadow-inner">
            <Brain className="h-8 w-8 text-white" />
          </div>
          <h2 className="font-display font-bold text-2xl tracking-tight">
            Welcome to ResumeIQ
          </h2>
          <p className="mt-1 text-xs text-indigo-100 max-w-sm mx-auto">
            Review and test alignment against applicant tracking systems using advanced machine intelligence.
          </p>
        </div>

        {/* Form Container */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field (Sign up only) */}
            {!isLogin && (
              <div className="space-y-1.5" id="auth-name-container">
                <label className="text-xs font-semibold text-slate-700 block">
                  Name
                </label>
                <div className="relative flex items-center">
                  <UserIcon className="h-4 w-4 text-slate-400 absolute left-3" />
                  <input
                    type="text"
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-all"
                    required={!isLogin}
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1.5" id="auth-email-container">
              <label className="text-xs font-semibold text-slate-700 block">
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3" />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-all"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5" id="auth-password-container">
              <label className="text-xs font-semibold text-slate-700 block">
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-slate-400 hover:text-slate-600 transition-colors p-1"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                  )}
                </button>
              </div>
            </div>

            {/* Password Confirm Field (Sign up only) */}
            {!isLogin && (
              <div className="space-y-1.5" id="auth-confirm-password-container">
                <label className="text-xs font-semibold text-slate-700 block">
                  Confirm Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-9 pr-10 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-all"
                    required={!isLogin}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 text-slate-400 hover:text-slate-600 transition-colors p-1"
                    title={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                  >
                    {showConfirmPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Status Feedback alerts */}
            {error && (
              <div
                id="auth-error-alert"
                className="p-3 bg-red-50 text-red-700 border border-red-100 rounded-xl flex items-start space-x-2 text-xs font-medium animate-head-shake"
              >
                <ShieldAlert className="h-4 w-4 text-red-600 mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div
                id="auth-success-alert"
                className="p-3 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl flex items-start space-x-2 text-xs font-medium"
              >
                <CheckCircle className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Submit Action */}
            <button
              type="submit"
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 mt-4 cursor-pointer"
            >
              <span>{isLogin ? "Sign In to ResumeIQ" : "Create Account"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Toggle Screen Option */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-500">
              {isLogin ? "New user to ResumeIQ?" : "Already have an account?"}
              <button
                type="button"
                onClick={() => {
                  resetFields();
                  setIsLogin(!isLogin);
                }}
                className="text-indigo-600 hover:text-indigo-700 font-semibold ml-1.5 hover:underline focus:outline-none cursor-pointer"
              >
                {isLogin ? "Create an account" : "Sign In instead"}
              </button>
            </p>
          </div>

          {/* Fast demo assistance helper */}
          {isLogin && (
            <div className="mt-4 p-3 bg-slate-50 border border-slate-100 rounded-xl text-center">
              <span className="text-[11px] text-slate-500 block mb-1 font-medium">Quick Sandbox Testing:</span>
              <button
                 onClick={handlePreloadAccount}
                 className="text-[10px] font-semibold text-indigo-700 hover:text-indigo-800 bg-indigo-50/50 hover:bg-indigo-50 px-3 py-1 rounded-lg transition"
              >
                 Load Demo Credentials (Alex Mercer)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
