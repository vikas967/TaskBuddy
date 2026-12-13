// Jab koi galat URL khole to yeh page dikhta hai.

import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container empty">
      <h1>404</h1>
      <p>Yeh page nahi mila.</p>
      <Link to="/" className="btn btn-primary">Home par jao</Link>
    </div>
  );
}

export default NotFound;
