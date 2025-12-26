import { Button } from "@/components/ui/button";
import { PersonStandingIcon } from "lucide-react";
import Link from "next/dist/client/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col gap-3">
      <h1 className="flex items-center text-4xl justify-center gap-3">
        <PersonStandingIcon size={50} className="text-pink-500" /> SupportMe
      </h1>
      <h2>The best dashboard to manage customer support</h2>
      <div className="flex gap-3 justify-center items-center">
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
        <small>or</small>
        <Button variant={"outline"} asChild>
          <Link href="/signup">Sign Up</Link>
        </Button>
      </div>
    </div>
  );
}
