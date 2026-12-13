// Jab data load ho raha ho tab dikhne wala chhota spinner aur message.

function Loader({ text = "Load ho raha hai..." }) {
  return (
    <div className="loader">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
}

export default Loader;
