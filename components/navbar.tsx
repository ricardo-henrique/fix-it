import { Screwdriver } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { ModeToggle } from "./mode-toggle";

export default function Navbar() {
  return (
    <div className="h-14 flex items-center justify-between px-7">
      <Link href={"/"} className="flex items-center text-2xl font-bold">
        <Screwdriver className="text-blue-800 dark:text-white" />
        Fix <span className="text-blue-800 dark:text-white">It</span>
      </Link>

      <div className="flex items-center gap-1">
        <Link
          href={"/auth/sign-in"}
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          Entrar
        </Link>
        <Link
          href={"/auth/sign-up"}
          className={buttonVariants({ variant: "default", size: "sm" })}
        >
          Registre-se
        </Link>
        <ModeToggle />
      </div>
    </div>
  );
}
