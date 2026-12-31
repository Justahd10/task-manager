import { useFilters } from "../contexts/FiltersContext";

/** @param {"search" | "status" | "priority"} name */
export default function useFilterItemValue(name) {
  const { filters, dispatch } = useFilters();
  const filter = filters.find(filter => filter[0] === name);
  let currentValue = "";

  if (filter) currentValue = filter[1];

  return {
    dispatch,
    currentValue
  }
}