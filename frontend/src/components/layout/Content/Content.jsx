import "./Content.css";
import { Outlet } from "react-router";

/**
 * @typedef {object} ContentProps
 * @property {string} title
 * @property {string} desc
 */

/** @param {ContentProps} props */
export default function Content({ title, desc }) {
  
  return (
    <div className="layout-content-container">
      <div className="page-header">
        <h2>{title}</h2>
        <p>{desc}</p>
      </div>
      <Outlet />
    </div>
  )
}