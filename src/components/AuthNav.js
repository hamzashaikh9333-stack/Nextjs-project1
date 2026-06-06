import Link from "next/link";
import { ModeToggle } from "./ToggleTheme";

const AuthNav = () => {
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-primary">NStore</div>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link
            href="/authLayout/login"
            className="font-medium text-foreground transition-colors hover:text-primary"
          >
            Login
          </Link>

          <Link
            href="/authLayout/register"
            className="rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Register
          </Link>

          <ModeToggle />
        </div>
      </div>
    </nav>
  );
};

export default AuthNav;
