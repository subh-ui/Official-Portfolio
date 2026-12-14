import "./SpinnerLoader.css";

export default function SpinnerLoader({ message = "Loading..." }) {
  return (
    <div className="spinner-loader" role="status" aria-live="polite" aria-busy="true">
      <span className="spinner-visual" aria-hidden="true">
        <span className="spinner-ring spinner-ring-outer" />
        <span className="spinner-ring spinner-ring-middle" />
        <span className="spinner-ring spinner-ring-inner" />
      </span>
      <span className="spinner-message">{message}</span>
    </div>
  );
}
