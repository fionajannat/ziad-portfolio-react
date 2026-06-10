function Contact() {
  return (
    <>
      <p>
        <span className="prompt">ziad@portfolio:</span>
        <span className="path">~</span>
        <span className="command">$ cd contact</span>
      </p>
      <div className="section">
        <div className="contact-grid">
          <div className="contact-item">
            📧 Email:
            <a href="mailto:ziad07rock@gmail.com">ziad07rock@gmail.com</a>
          </div>
          <div className="contact-item">
            🔗 Github:
            <a href="https://github.com/atiqueahmedziad" target="_blank">
              atiqueahmedziad
            </a>
          </div>
          <div className="contact-item">
            🔗 LinkedIn:
            <a href="https://linkedin.com/in/atiqueahmedziad" target="_blank">
              atiqueahmedziad
            </a>
          </div>
          <div className="contact-item">
            📞 Phone: <span className="no">(+880) 133-029-9700</span>
          </div>
        </div>
      </div>
    </>
  );
}
export default Contact;
