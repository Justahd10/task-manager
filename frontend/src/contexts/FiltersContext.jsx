import { useContext, createContext, useReducer } from "react";

const FiltersContext = createContext();
const defaultFilters = [
  ["status", "all"],
  ["priority", "all"]
]

export function FiltersProvider({ children }) {
  const [filters, dispatch] = useReducer(filtersReducer, defaultFilters);
  console.log(filters)
  return (
    <FiltersContext.Provider value={{
      filters,
      dispatch
    }}>
      {children}
    </FiltersContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FiltersContext);

  if (!context)
    throw new Error(
      "Canot use context without a provider: FiltersContext"
    );

  return context
}

function filtersReducer(state, action) {
  let stateCopy = structuredClone(state);

  /** @param {"search" | "status" | "priority"} name */
  function removeParam(name) {
    stateCopy = stateCopy.filter((item) => item[0] !== name);
  }

  switch (action.type) {
    case "SEARCH":
      removeParam("search");
      if (action.value.length > 0) {
        stateCopy.push(["search", action.value]);
      }

      break;

    case "STATUS":
      removeParam("status");
      stateCopy.push(["status", action.value]);
      break;

    case "PRIORITY":
      removeParam("priority");
      stateCopy.push(["priority", action.value]);
      break;

    case "REFRESH": return defaultFilters
  }

  return stateCopy;
}