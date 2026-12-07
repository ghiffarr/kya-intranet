"use client";
import { useActionState, useState } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { logIn } from "@/app/actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(logIn, undefined);
  const [visible, setVisible] = useState(false);
  return (
    <form action={action} className="login-form">
      <label htmlFor="email">Email address</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="username"
        placeholder="Your review account email"
        required
        maxLength={254}
      />
      <label htmlFor="password">Password</label>
      <div className="password-field">
        <input
          id="password"
          name="password"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          placeholder="Enter your password"
          required
          maxLength={128}
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="primary-button" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
        <ArrowRight size={18} />
      </button>
      <p className="login-help">
        Need access? Ask your project contact for a review account.
      </p>
    </form>
  );
}
