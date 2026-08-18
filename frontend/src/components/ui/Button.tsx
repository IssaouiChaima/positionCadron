import { ButtonHTMLAttributes } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger"
}

const VARIANTS = {
  primary: "bg-industrial-900 text-white hover:bg-industrial-800 shadow-sm",
  secondary: "bg-blue-50 text-industrial-900 hover:bg-blue-100",
  danger: "bg-status-out text-white hover:bg-red-700",
}

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  )
}
