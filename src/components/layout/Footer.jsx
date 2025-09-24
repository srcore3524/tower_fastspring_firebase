'use client';
import { FaDiscord, FaTwitter, FaInstagram } from 'react-icons/fa'
import '@/styles/Footer.css'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/images/logo.webp" alt="Game Shop Logo" />
              <div>
                <h2>The Tower - Idle Tower Defense</h2>
                <p>Tech Tree Games</p>
              </div>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-links-section">
              <h3>Shop</h3>
              <ul>
                <li><a href="#gems">Gems</a></li>
                <li><a href="#packs">Packs</a></li>
                <li><a href="#featured">Featured</a></li>
              </ul>
            </div>

            <div className="footer-links-section">
              <h3>Support</h3>
              <ul>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#terms">Terms of Service</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
              </ul>
            </div>

            <div className="footer-links-section">
              <h3>Community</h3>
              <ul>
                <li><a href="#discord">Discord</a></li>
                <li><a href="#twitter">Twitter</a></li>
                <li><a href="#instagram">Instagram</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-social">
            <a href="#discord" className="social-icon">
              <FaDiscord />
            </a>
            <a href="#twitter" className="social-icon">
              <FaTwitter />
            </a>
            <a href="#instagram" className="social-icon">
              <FaInstagram />
            </a>
          </div>

          <div className="footer-copyright">
            <p>Powered by <span className="provider">Tech Tree Games</span></p>
            <p>© 2024 Tech Tree Games. All rights reserved.</p>
          </div>

          <div className="footer-legal">
            <a href="#affiliate">Join Affiliate Program</a>
            <a href="#privacy">Privacy settings</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer