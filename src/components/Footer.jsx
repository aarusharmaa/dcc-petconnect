import "../styles/footer.css";

export default function Footer() {
  return (
    <div className="footer">
      <div className="footer-top"></div>

      <div className="footer-bottom">
        <input placeholder="Your Email" />
        <button>Subscribe</button>
      </div>
    </div>
  );
}