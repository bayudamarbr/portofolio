import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span className="footer__stack">built with react · typescript · vite</span>
    </footer>
  );
}
