import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
};

export const Button: React.FC<ButtonProps> = ({ variant = "default", className = "", ...props }) => {
  const base = "px-4 py-2 rounded font-medium transition";
  const style =
    variant === "outline"
      ? `${base} border border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white`
      : `${base} bg-black text-white hover:bg-gray-700`;

  return <button className={`${style} ${className}`} {...props} />;
};
