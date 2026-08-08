export default function Logo({ size }) {
  return (
    <div className="rail-logo" style={size ? { width: size, height: size } : undefined} />
  );
}
