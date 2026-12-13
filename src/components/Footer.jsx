// Neeche wala footer jo har page par dikhta hai.

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} TaskBuddy · MERN stack se bana hua</p>
      </div>
    </footer>
  );
}

export default Footer;
