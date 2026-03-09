import React from "react";
import classes from "./confirmationModal.module.css";

export const ConfirmationModal = ({
  open,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
}) => {
  if (!open) return null;

  return (
    <div className={classes.overlay}>
      <div className={classes.modal}>
        <div className={classes.header}>
          <h3>{title}</h3>
        </div>

        <div className={classes.body}>
          <p>{message}</p>
        </div>

        {/* Progress Bar */}
        {loading && (
          <div className={classes.progressWrapper}>
            <div className={classes.progressBar}></div>
          </div>
        )}

        <div className={classes.actions}>
          <button
            className={classes.cancelButton}
            onClick={onCancel}
            disabled={loading}
          >
            {cancelText}
          </button>

          <button
            className={classes.confirmButton}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Processing..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};