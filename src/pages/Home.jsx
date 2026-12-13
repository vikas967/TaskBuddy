// Landing page: website kya karti hai, features aur Signup/Login ke buttons.

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const FEATURES = [
  { icon: "📝", title: "Task likho", text: "Title, description, priority aur due date ke sath naya task banao." },
  { icon: "🔍", title: "Jaldi dhoondo", text: "Search aur filter se koi bhi task turant milega." },
  { icon: "📊", title: "Dashboard", text: "Kitne kaam baaki hain, kitne ho gaye, ek nazar me dekho." },
  { icon: "🛡️", title: "Admin panel", text: "Admin saare users aur unke tasks sambhal sakta hai." },
];

function Home() {
  const { user } = useAuth();

  return (
    <div className="container">
      <section className="hero">
        <h1>Apne saare kaam, ek jagah.</h1>
        <p>TaskBuddy ek simple task manager hai. Kaam likho, status badlo, aur dekho ki aaj kya bacha hai.</p>
        <div className="hero-buttons">
          {user ? (
            <Link to="/dashboard" className="btn btn-primary">Dashboard kholo</Link>
          ) : (
            <>
              <Link to="/signup" className="btn btn-primary">Free account banao</Link>
              <Link to="/login" className="btn btn-light">Login karo</Link>
            </>
          )}
        </div>
      </section>

      <section className="feature-grid">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="card feature">
            <span className="feature-icon">{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Home;
