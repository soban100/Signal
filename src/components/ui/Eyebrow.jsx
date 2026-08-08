export default function Eyebrow({ className, style, children }) {
  return (
    <span className={`eyebrow${className ? ` ${className}` : ''}`} style={style}>
      {children}
    </span>
  );
}
