import { useState } from "react";
import "./Select.css";

const INITIAL_STATE = [
  { id: 1, label: "Mango" },
  { id: 2, label: "Banana" },
  { id: 3, label: "Apple" },
  { id: 4, label: "Avacado" },
];

export default function Select() {
  const [isInputActive, setIsInputActive] = useState(false);
  const [options, setOptions] = useState(INITIAL_STATE);
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");

  console.log("search", search);
  console.log("selected", selected);

  const handleInputChange = (e) => {
    setSearch(e.target.value);
  };

  const handleOptionSelect = (label) => {
    console.log("label", label);
    setSelected((prev) => {
      const existingIndex = prev.findIndex((item) => item.label === label);
      console.log("existingIndex", existingIndex);
      if (existingIndex === -1) {
        return [...prev, { id: Date.now(), label }];
      } else {
        const temp = [...prev];
        temp.splice(existingIndex, 1);
        return [...temp];
      }
    });
  };

  return (
    <div className="select-common">
      <div className="input-wrapper">
        {selected?.length
          ? selected.map((item) => <div className="chip">{item.label}</div>)
          : null}
        <input
          className="select-input"
          type="text"
          placeholder="Search..."
          onFocus={() => setIsInputActive(true)}
          // onBlur={() => setIsInputActive(false)}
          onChange={handleInputChange}
        />
      </div>
      {isInputActive ? (
        <ul>
          {options?.map((option, index) => {
            if (!option.label.includes(search)) return;
            return (
              <li
                key={option?.id}
                onClick={() => handleOptionSelect(option?.label)}
              >
                {option?.label}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
