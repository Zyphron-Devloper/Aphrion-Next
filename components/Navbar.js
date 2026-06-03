import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link className="brand" href="/">
          Aphrion
        </Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/workshop">Workshop</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/tos">ToS</Link>
        </div>
      </div>
    </nav>
  );
}

