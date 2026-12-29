import { useEffect, useState } from "react";
import logo from "../assets/logo.svg";
import classes from "./branding.module.css";

const deals = ["PREXO", "VRP", "OPEN BOX", "ACCESSORIES", "SPARES"];

export const Branding = () => {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((current) => (current + 1) % deals.length);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (reducedMotion?.matches) return;
    const interval = setInterval(next, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={classes.heading}>
      <div className={classes.heading__box}>
        <img src={logo} alt="Logo" className={classes.heading__logo} />
        <h1 className={classes.heading__title}>MobiGarage</h1>
      </div>
      <div className={classes.deals}>
        <h2 className={classes.heading__subtitle}>Best Deals on: </h2>
        <button type="button" onClick={next} className={classes.heading__subtitle__highlight}>
          <span key={index}>{deals[index]}</span>
        </button>
      </div>
    </div>
  );
};
