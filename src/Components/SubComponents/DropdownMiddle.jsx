import { useEffect, useState } from 'react';

const DropdownMiddle = ({options, onChange}) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const handleSelect = (value) => {
    setSelected(value);
    setOpen(false);
    if (onChange) {
      onChange({ value });
    }
  };

  return (
    <div className="relative inline-block text-left text-sm">
      <div
        onClick={() => setOpen(!open)}
        className="bg-white rounded-sm text-black w-5  text-center border border-stone-300 shadow-sm opacity-100"
      >
        {selected || '0'}
      </div>

      {open && (
        <ul
          className="absolute text-center left-0 top-1/2 -translate-y-1/2 w-6 bg-white border rounded-sm shadow z-10 text-black text-xs"
        >
          {options.map((value) => (
            <li
              key={value}
              onClick={() => handleSelect(value)}
              className="px-2 py-1 hover:bg-stone-200 cursor-pointer"
            >
              {value}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DropdownMiddle;