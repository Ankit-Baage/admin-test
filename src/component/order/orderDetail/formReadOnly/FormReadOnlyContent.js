import classes from "./formReadOnlyContent.module.css";

export const FormReadonlyContent = ({
  id,
  label,
  content = "",
  required = false,
 
}) => {
  return (
    <div className={classes.wrapper}>
      <div className={`${classes.inputBox} ${classes.readOnlyBox}`}>
        <div
          id={id}
          className={classes.content}
         
          dangerouslySetInnerHTML={{ __html: content }}
        />
        <label htmlFor={id} className={classes.floatingLabel}>
          {label}
          {required && <span className={classes.asterisk}>*</span>}
        </label>
      </div>
    </div>
  );
};
