import "./Header.css";
import Icon from "../../common/Icon/Icon";

/**
 * @typedef {object} HeaderProps
 * @property {string} label
 */

/**
 * @param {HeaderProps} param0 
 */
export default function Header({ label }) {
  return (
    <header className="layout-header-container">
      <div>
        <Icon name="taskChecked" />
        <h1>{label}</h1>
      </div>
    </header>
  )
}