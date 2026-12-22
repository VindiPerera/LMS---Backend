import { Link } from 'react-router-dom'
import appIcon from '../../assets/images/facetalk_app_icon.png'
import { IconShield, IconGlobe, IconPhone, IconMail, IconMapPin } from '../common/Icons.jsx'
import './Layout.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__top">
          {/* Brand Info */}
          <div className="footer__brand-col">
            <Link to="/" className="footer__brand">
              <span className="brand-wordmark">Studio <span className="brand-wordmark__accent">emotion</span></span>
            </Link>
            <p className="footer__tagline">
              A modern photography advice and learning mobile application empowering students, educators, and creators to shoot confidently and connect worldwide.
            </p>
            <div className="footer__app-badge">
              <img src={appIcon} alt="App Icon" className="footer__app-icon" />
              <div>
                <div className="footer__app-title">Studio emotion LMS Mobile</div>
                <div className="footer__app-sub">Available on iOS & Android</div>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div className="footer__col">
            <h4 className="footer__heading">Platform</h4>
            <ul className="footer__list">
              <li><a href="/#features">Critique Rooms</a></li>
              <li><a href="/#features">Photo Feedback</a></li>
              <li><a href="/#features">1-on-1 Mentoring</a></li>
              <li><a href="/#features">Photo Moments</a></li>
              <li><a href="/#audience">Skill Streaks</a></li>
              <li><a href="/#pricing">VIP Pricing</a></li>
            </ul>
          </div>

          {/* Target Audience */}
          <div className="footer__col">
            <h4 className="footer__heading">Who It's For</h4>
            <ul className="footer__list">
              <li><a href="/#audience">Photography Students</a></li>
              <li><a href="/#audience">Hobbyists</a></li>
              <li><a href="/#audience">Mentors & Tutors</a></li>
              <li><a href="/#audience">Creators & Freelancers</a></li>
              <li><a href="/#audience">Portfolio & Exam Prep</a></li>
            </ul>
          </div>

          {/* Legal & Compliance - Explicitly required */}
          <div className="footer__col">
            <h4 className="footer__heading">Legal & Policies</h4>
            <ul className="footer__list">
              <li>
                <Link to="/terms" className="footer__legal-link">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="footer__legal-link">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/refund" className="footer__legal-link">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer__legal-link">
                  Contact Us
                </Link>
              </li>
              <li>
                <span className="footer__badge-status">
                  <IconShield size={14} /> Safe Community
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Info - Business details for billing/payment partners */}
          <div className="footer__col">
            <h4 className="footer__heading">Contact Us</h4>
            <ul className="footer__list footer__contact-list">
              <li className="footer__contact-item">
                <IconPhone size={14} />
                <a href="tel:+94775559738">+94 77 555 9738</a>
              </li>
              <li className="footer__contact-item">
                <IconMail size={14} />
                <a href="mailto:studioemotion87@gmail.com">studioemotion87@gmail.com</a>
              </li>
              <li className="footer__contact-item">
                <IconMapPin size={14} />
                <span>17E, 1/1, Stanly Thilakarathna Mawatha, Nugegoda, Sri Lanka</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <div className="footer__copyright">
            © {new Date().getFullYear()} Studio emotion Photography Network. All rights reserved.
          </div>
          <div className="footer__meta">
            <span className="footer__meta-item">
              <IconGlobe size={14} /> Global Photography Learning
            </span>
            <span className="footer__meta-divider">•</span>
            <Link to="/privacy">Data Privacy</Link>
            <span className="footer__meta-divider">•</span>
            <Link to="/terms">Terms</Link>
            <span className="footer__meta-divider">•</span>
            <Link to="/refund">Refunds</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
