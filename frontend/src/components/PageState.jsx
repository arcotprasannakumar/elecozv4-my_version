import { Link } from "react-router-dom";

function PageState({
  eyebrow,
  title,
  message,
  tone = "default",
  actionLabel,
  actionTo,
  actionVariant = "primary",
  onAction,
}) {
  const toneClassName = tone === "error" ? "border-red-200" : "";
  const eyebrowClassName =
    tone === "error" ? "eyebrow text-red-600" : "eyebrow";
  const actionClassName =
    actionVariant === "secondary" ? "secondary-button mt-6" : "primary-button mt-6";

  return (
    <div className={`empty-state ${toneClassName}`.trim()}>
      <p className={eyebrowClassName}>{eyebrow}</p>
      <h2 className="empty-state-title">{title}</h2>
      <p className="muted-copy mt-3">{message}</p>

      {actionLabel && actionTo ? (
        <Link to={actionTo} className={actionClassName}>
          {actionLabel}
        </Link>
      ) : null}

      {actionLabel && onAction ? (
        <button type="button" onClick={onAction} className={actionClassName}>
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

export default PageState;
