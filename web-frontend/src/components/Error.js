import './error.css'

export default function Error({ message, ...props }) {
  if (!message?.trim()) {
    return null
  }

  return (
    <div id="error" {...props}>
      <b>Error</b>: {message}
    </div>
  )
}
