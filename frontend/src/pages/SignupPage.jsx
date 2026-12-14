import React, { useState } from "react";
import { Link } from "react-router-dom";
import { User, Mail, Lock, Eye, EyeOff, Building2 } from "lucide-react";

import { TitliButton } from "@/components/titli/TitliButton";
import { ButterflyLoader } from "@/components/titli/ButterflyLoader";
import { REGISTER } from "@/constants/testIds";

/**
 * Reusable pill-shaped input field with a leading icon and optional trailing action.
 */
function InputField({
  label,
  icon: Icon,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  testId,
  rightSlot = null,
}) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.08em] text-[#4A4A4A] font-bold mb-1.5">
        {label}
      </span>

      <div className="flex items-center gap-3 rounded-full bg-white border border-black/10 focus-within:border-[#EC5A99] focus-within:ring-2 focus-within:ring-[#EC5A99]/15 px-4 py-3 transition-colors">
        <Icon className="w-4 h-4 shrink-0 text-black/40" aria-hidden="true" />
        <input
          data-testid={testId}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="w-full bg-transparent outline-none focus-visible:outline-none text-[14px] text-[#111] placeholder:text-black/35"
        />
        {rightSlot}
      </div>
    </label>
  );
}

export default function SignupPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    organizationCode: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const updateField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (error) setError("");
    if (success) setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const name = form.fullName.trim();
    const email = form.email.trim();

    if (!name) {
      return setError("Please enter your full name.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return setError("Please enter a valid email address.");
    }
    if (form.password.length < 8) {
      return setError("Password must be at least 8 characters.");
    }
    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match.");
    }

    // Frontend validation passed; ready to connect to a signup API endpoint.
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 350);
  };

  const renderVisibilityToggle = (visible, onToggle, label) => (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className="shrink-0 text-black/40 hover:text-[#EC5A99] transition-colors focus:outline-none"
    >
      {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
    </button>
  );

  return (
    <>
      <h1 className="text-center mt-3 font-sans font-extrabold text-[28px] sm:text-[30px] leading-[1.15] tracking-tight text-[#111]">
        Create an account
      </h1>

      {/* Signup form */}
      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
        <InputField
          label="Full Name"
          icon={User}
          value={form.fullName}
          onChange={updateField("fullName")}
          placeholder="Enter your full name"
          autoComplete="name"
          testId={REGISTER.nameInput}
        />

        <InputField
          label="Email"
          icon={Mail}
          type="email"
          value={form.email}
          onChange={updateField("email")}
          placeholder="Enter your email"
          autoComplete="email"
          testId={REGISTER.emailInput}
        />

        <InputField
          label="Organizational Code"
          icon={Building2}
          value={form.organizationCode}
          onChange={updateField("organizationCode")}
          placeholder="Enter your organizational code"
          autoComplete="off"
          testId={REGISTER.organizationCodeInput}
        />

        <InputField
          label="Password"
          icon={Lock}
          type={showPassword ? "text" : "password"}
          value={form.password}
          onChange={updateField("password")}
          placeholder="Create a password"
          autoComplete="new-password"
          testId={REGISTER.passwordInput}
          rightSlot={renderVisibilityToggle(
            showPassword,
            () => setShowPassword((v) => !v),
            showPassword ? "Hide password" : "Show password"
          )}
        />

        <InputField
          label="Confirm Password"
          icon={Lock}
          type={showConfirmPassword ? "text" : "password"}
          value={form.confirmPassword}
          onChange={updateField("confirmPassword")}
          placeholder="Confirm your password"
          autoComplete="new-password"
          testId={REGISTER.passwordConfirmInput}
          rightSlot={renderVisibilityToggle(
            showConfirmPassword,
            () => setShowConfirmPassword((v) => !v),
            showConfirmPassword ? "Hide confirm password" : "Show confirm password"
          )}
        />

        {error && (
          <div
            role="alert"
            className="rounded-2xl border border-[#EC5A99]/25 bg-[#EC5A99]/5 px-4 py-2.5 text-[13px] text-[#B83268]"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="rounded-2xl border border-[#EC5A99]/30 bg-[#FEF1F8] px-4 py-3 text-[13px] text-[#8F4A69]"
          >
            Account details validated! Ready to sign in once registration is connected.
          </div>
        )}

        <TitliButton
          type="submit"
          size="lg"
          disabled={loading}
          data-testid={REGISTER.submitButton}
          className="w-full justify-center !mt-6"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <ButterflyLoader size={18} tone="white" />
              Creating account…
            </span>
          ) : (
            "Sign up →"
          )}
        </TitliButton>
      </form>

      {/* Footer link */}
      <div className="mt-6 pt-5 border-t border-black/[0.08] text-[13px] text-[#4A4A4A] text-center font-body">
        Already have an account?{" "}
        <Link
          to="/login"
          data-testid={REGISTER.loginLink}
          className="text-[#EC5A99] font-semibold hover:underline"
        >
          Sign in
        </Link>
      </div>
    </>
  );
}
