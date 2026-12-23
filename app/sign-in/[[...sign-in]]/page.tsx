import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="auth-page">
      <div className="auth-left">
        <span className="logo-text">Clarity</span>
        <p className="auth-tagline">Welcome back.</p>
        <p className="auth-subtitle">Your documents and chat history are where you left them.</p>
      </div>
      <div className="auth-right">
        <SignIn
          routing="path"
          path="/sign-in"
          fallbackRedirectUrl="/chat"
          appearance={{
            elements: {
              rootBox: "w-full max-w-[380px]",
              card: "shadow-none border-none bg-transparent p-0",
              headerTitle: "text-heading-xl text-[var(--color-ink)]",
              headerSubtitle: "text-body-md text-[var(--color-ink-secondary)]",
              formButtonPrimary:
                "bg-[var(--color-blue)] hover:bg-[var(--color-blue-dark)] text-white rounded-[var(--r-md)] h-10 text-sm font-medium",
              formFieldInput:
                "border-[var(--color-border)] rounded-[var(--r-md)] h-10 text-sm focus:border-[var(--color-blue)]",
              socialButtonsBlockButton:
                "border-[var(--color-border)] rounded-[var(--r-md)] h-10 text-sm hover:bg-[var(--color-surface)]",
              footerActionLink: "text-[var(--color-blue)] font-medium",
            },
          }}
        />
      </div>
    </div>
  );
}
