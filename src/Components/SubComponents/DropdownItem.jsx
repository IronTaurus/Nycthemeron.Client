import { NavLink } from "react-router-dom";

const DropdownItem = ({ title, path }) => {
  return (
    <li>
      <NavLink
        to={path}
        className={({ isActive }) =>
          `block px-3 py-1 text-xs hover:bg-stone-700 ${
            isActive ? "bg-stone-600 text-white" : "text-gray-200"
          }`
        }
      >
        {title}
      </NavLink>
    </li>
  );
};

export default DropdownItem;