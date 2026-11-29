import type { ReactNode } from "react";

// import TodoEditForm from "../TodoEditForm/TodoEditForm";
import "./todoCard.css"


interface CardProps {
  children: ReactNode;
  className?: string;
}


export default function Card({children, className = ""}: CardProps) {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
}
