import './input.css'

export default function Input({ children, ...props }) {
  return <input {...props}>{children}</input>
}
