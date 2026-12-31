import Button from "../../common/Button/Button";
import Icon from "../../common/Icon/Icon";
import { useDrawer } from "../../../contexts/DrawerContext";
import "./FiltersDrawerButton.css";

export default function FiltersDrawerButton() {
  const { open } = useDrawer();

  return (
    <Button className="filter-drawer-btn"
      type="button"
      onClick={open}
    >
      <Icon name="filter" />
      <span>Filtrar e organizar</span>
    </Button>
  )
}