/**
 * @typedef {import("react").ButtonHTMLAttributes & {
 *  onClick: import("react").MouseEventHandler<HTMLButtonElement>,
 *  variant: "primary" | "secondary"
 * }} ButtonProps
 */
/** @param {ButtonProps} props */
export default function Button({ children, onClick, ...props }) {
  return (
    <button
      {...props}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
