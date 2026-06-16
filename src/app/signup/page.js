import SignupForm from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <main className="max-w-md mx-auto mt-20">
      <h1 className="text-3xl font-bold mb-6">
        Signup
      </h1>

      <SignupForm />
    </main>
  );
}