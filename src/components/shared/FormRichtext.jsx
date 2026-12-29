import { forwardRef, lazy, Suspense } from "react";
import classes from "./formRichText.module.css";

const ReactQuill = lazy(() => import("./RichTextEditor"));

export const FormRichText = forwardRef(
  (
    {
      id,
      label,
      value,
      onChange,
      disabled = false,
      required = false,
      error,
    },
    quillRef
  ) => {
    const isFilled = Boolean(
      value &&
        new DOMParser()
          .parseFromString(value, "text/html")
          .body.textContent.trim()
    );

    return (
      <div className={classes.wrapper}>
        {/* ---------- HEADING ROW ---------- */}
        <div className={classes.headingRow}>
          <span className={classes.heading}>
            {label}
            {required && (
              <span
                className={`
                  ${classes.asterisk}
                  ${isFilled ? classes.active : ""}
                  ${error ? classes.error : ""}
                  ${disabled ? classes.disabled : ""}
                `}
              >
                *
              </span>
            )}
          </span>

          {error && (
            <span className={classes.errorIcon} title={error} role="alert">
              ⚠
            </span>
          )}
        </div>

        {/* ---------- EDITOR ---------- */}
        <div
          className={`
            ${classes.editorBox}
            ${isFilled ? classes.filled : ""}
            ${disabled ? classes.disabled : ""}
            ${error ? classes.error : ""}
          `}
        >
          <Suspense fallback={<span role="status">Loading editor...</span>}>
            <ReactQuill
              ref={quillRef}
              value={value}
              onChange={onChange}
              readOnly={disabled}
              theme="snow"
              className={classes.editor}
            />
          </Suspense>
        </div>
      </div>
    );
  }
);
