import Link from "next/link";
import { buttonVariants } from "../ui/button";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b-2 py-2.5">
      <div className="flex flex-col items-center gap-8">
        <Link href="/">
          <h1 className="text-3xl font-bold text-violet-600 ">
            NEXT<span className="text-blue-500">PRO</span>
          </h1>
        </Link>
      </div>
      <div className=" flex items-center justify-center gap-1 ">
        <Link
          className={buttonVariants({ variant: "ghost", size: "default" })}
          href="/home"
        >
          <div>Home</div>
        </Link>
        <Link
          className={buttonVariants({ variant: "ghost", size: "default" })}
          href="/blogs"
        >
          <div>Blog</div>
        </Link>
        <Link
          className={buttonVariants({ variant: "ghost", size: "default" })}
          href="/create"
        >
          <div>Create</div>
        </Link>
      </div>
      <div className="flex items-center justify-center gap-2 px-2">
        <Link className={buttonVariants()} href="/auth/register">
          <div>Register</div>
        </Link>
        <Link
          className={buttonVariants({
            variant: "outline",
          })}
          href="/auth/login"
        >
          <div>Login</div>
        </Link>
      </div>
    </nav>
  );
}
