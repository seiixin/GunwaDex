import Link from "next/link";
import { useRouter } from "next/router";

export default function NavigationBar() {
  const router = useRouter();
  const isActive = (path) => router.pathname === path;

  const linkClass = (path) =>
    [
      "text-[15px] cursor-pointer transition",
      "hover:text-red-300",
      isActive(path) ? "text-[#ff4d4d] font-semibold" : "",
    ].join(" ");

  return (
    <header className="w-full bg-[#4A2E0B] text-white px-8 py-3 flex items-center justify-between">
      {/* LEFT: Logo */}
      <div className="flex items-center gap-3">
        <img
          src="/Images/gunwadexpfp.jpg" // palitan kung iba logo path mo
          alt="GunwaDex"
          className="w-10 h-10 rounded-md object-cover"
        />
        <span className="text-2xl font-semibold tracking-wide">GunwaDex</span>
      </div>

      {/* RIGHT: Search + ALL nav links (dikit-dikit, lahat nasa kanan) */}
      <div className="flex items-center gap-5">
        {/* Search icon sa left ng nav links */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-300 to-pink-500 flex items-center justify-center cursor-pointer">
          <span className="text-sm">🔍</span>
        </div>

        <nav className="flex items-center space-x-5">
          <Link href="/" className={linkClass("/")}>
            Home
          </Link>
          <Link href="/articles" className={linkClass("/articles")}>
            Articles
          </Link>
          <Link href="/categories" className={linkClass("/categories")}>
            Categories
          </Link>
          <Link href="/authors" className={linkClass("/authors")}>
            Authors
          </Link>
          <Link href="/login" className={linkClass("/login")}>
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
