
import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { ArrowRight, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";

import useAuth from "../hooks/useAuth";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import getErrorMessage from "../utils/getErrorMessage";

export default function Login() {
  const { login, sessionError } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitting(true);
    setError("");

    try {
      await login({
        email: form.email.trim(),
        password: form.password,
      });

      toast.success("Welcome back!");

      const from = location.state?.from;

      const destination = from
        ? `${from.pathname}${from.search || ""}`
        : "/dashboard";

      navigate(destination, { replace: true });
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">
        Welcome back
      </h1>

      <p className="mt-2 text-sm text-slate-500">
        Sign in to your DevTrack workspace.
      </p>

      {(error || sessionError) && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-700"
        >
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          {error || sessionError}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5"
      >
        <Input
          label="Email address"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />

        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
          autoComplete="current-password"
          required
        />

        <Button
          type="submit"
          loading={submitting}
          className="w-full"
        >
          {submitting ? "Signing in..." : "Sign in"}

          {!submitting && <ArrowRight size={16} />}
        </Button>
      </form>

      <p className="mt-7 text-center text-sm text-slate-500">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-brand-600 hover:underline"
        >
          Create account
        </Link>
      </p>
    </div>
  );
}
