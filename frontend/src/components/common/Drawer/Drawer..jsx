import Button from "../Button/Button.jsx";
import Icon from "../Icon/Icon.jsx";
import { useDrawer } from "../../../contexts/DrawerContext.jsx";
import "./Drawer.css";

/**
 * @typedef {object} BaseDrawerProps
 * @property {string} className
 */

/**
 * @typedef {object} DrawerRootProps
 * @extends {BaseDrawerProps}
 * @property {"left" | "right"} align
 */

/**
 * @typedef {object} DrawerHeaderProps
 * @extends {BaseDrawerProps}
 * @property {string} title
 */

/** @param {DrawerHeaderProps} props */
function DrawerRoot({ children, className, align }) {
  const { visible } = useDrawer();
  const side = align === "right" ? "right" : "left";
  const state = visible ? "open" : "close";
  const drawerClassName = ["drawer", `drawer--${state}-${side}`, className]
    .filter(Boolean)
    .join(" ");

  return <aside className={drawerClassName}>{children}</aside>;
}

/** @param {DrawerHeaderProps} props */
function DrawerHeader({ className, title, desc }) {
  const { close } = useDrawer();

  const headerClassName = ["drawer__header", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={headerClassName}>
      <Button className="drawer__close" onClick={close} aria-label="Fechar">
        <Icon name="close" />
      </Button>
      {(title || desc) && (
        <div className="drawer__header-text">
          {title && <span className="drawer__title">{title}</span>}
          {desc && <span className="drawer__description">{desc}</span>}
        </div>
      )}
    </div>
  );
}

/** @param {BaseDrawerProps} props */
function DrawerContent({ children, className }) {
  const contentClassName = ["drawer__content", className]
    .filter(Boolean)
    .join(" ");

  return <div className={contentClassName}>{children}</div>;
}

export default {
  Root: DrawerRoot,
  Header: DrawerHeader,
  Content: DrawerContent,
};
