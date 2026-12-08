import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";

export default async function LoginPage() {
  if ((await auth())?.user) redirect("/dashboard");
  return (
    <main className="login-page">
      <h1>Sign in</h1>
      <LoginForm />
    </main>
  );
}
