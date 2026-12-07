"use server";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

export async function logIn(_previous: string | undefined, formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.type === "CredentialsSignin")
        return "The email or password is incorrect. Please try again.";
      return "Sign-in is temporarily unavailable. Please contact the project team.";
    }
    throw error;
  }
}
export async function logOut() {
  await signOut({ redirectTo: "/login" });
}
