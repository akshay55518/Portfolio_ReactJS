import { profile } from "../data/portfolioData";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-layout">
        <a className="footer-brand" href="#home">
          {profile.name}<span>.</span>
        </a>
        <p>Backend development / APIs / systems that work.</p>
        <a className="footer-top" href="#home">
          Back to top <span aria-hidden="true">↑</span>
        </a>
        <small>© {new Date().getFullYear()} {profile.name}</small>
      </div>
    </footer>
  );
}

export default Footer;
