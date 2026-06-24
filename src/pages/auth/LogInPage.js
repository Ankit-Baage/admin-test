import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "../../services/authApiSlice";
import { Branding } from "../../component/branding/Branding";
import { FormInput } from "../../component/shared/formElements/formInput/FormInput";
import classes from "./loginPage.module.css";

export const LoginPage = () => {
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 5) {
      newErrors.password = "Password must be at least 5 characters long";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (e) => {
    e?.preventDefault();
    if (!validate()) return;

    const toastId = toast.loading("Signing in...");
    try {
      const response = await login({ email_id: email, password }).unwrap();
      toast.update(toastId, {
        render: response.message.displayMessage,
        type: "success",
        isLoading: false,
        autoClose: 2000,
      });
      navigate("/");
    } catch (err) {
      toast.update(toastId, {
        render: err?.data?.message?.displayMessage || "Invalid email or password",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }
  };

  return (
    <div className={classes.box}>
      <div className={classes.box__section}>
        <Branding />

        <form onSubmit={onSubmit} className={classes.box__section__form}>
          <FormInput
            id="email"
            type="email"
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            required
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                document.getElementById("password")?.focus();
              }
            }}
          />

          <FormInput
            id="password"
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            required
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onSubmit();
              }
            }}
          />

          <button
            type="submit"
            disabled={isLoading}
            className={
              isLoading
                ? classes.box__section__form__submitBtn__disabled
                : classes.box__section__form__submitBtn
            }
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
};
