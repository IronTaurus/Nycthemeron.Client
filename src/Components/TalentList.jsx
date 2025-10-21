import {
  Agility_ico,
  Body_ico,
  Mind_ico,
  Mystic_ico,
  Presence_ico,
} from "../Components/svgComponents/Svg_Icons";
import { useEffect, useState } from "react";

const TalentList = ({ talent, removeItem }) => {
  const svgIcons = (type) => {
    const icons = {
      Agility: <Agility_ico />,
      Body: <Body_ico />,
      Mind: <Mind_ico />,
      Mystic: <Mystic_ico />,
      Presence: <Presence_ico />,
    };
    return icons[type];
  };

  const typeColors = (type) => {
    const colors = {
      Body: "bg-red-300",
      Agility: "bg-green-400",
      Mind: "bg-blue-300",
      Mystic: "bg-purple-400",
      Presence: "bg-yellow-400",
      Basic: "bg-stone-400",
      Multi: "bg-pink-400",
    };
    return colors[type] || colors.Multi;
  };

  const [expandedId, setExpandedId] = useState({});

  const toggleExpand = (id) => {
    setExpandedId((prev) => ({
      ...prev,
      [id]: !prev[id], // toggle true/false
    }));
  };

  return (
    <div
      key={talent.id}
      className={`rounded-md text-black 
            ${
              talent.talentTypes && talent.talentTypes.length > 1
                ? typeColors("Multi")
                : talent.talentTypes && talent.talentTypes.length === 1
                ? typeColors(talent.talentTypes[0].name) // <--- use .name
                : typeColors("None")
            }
              shadow cursor-pointer mr-2 ml-2 min-w-120 max-w-120`}
      onClick={() => toggleExpand(talent.id)}
    >
      <div className="flex flex-col pl-2">
        <div className="flex">
        <div className="flex">
          <div className="text-md font-bold text-left w-60">{talent.title}</div>
          <div className="flex gap-2">
            <div className="text-sm font-medium w-12 text-left">
              TP: {talent.cost}
            </div>
          </div>
        </div>
        <div className="flex justify-between w-full">
          <div className="flex gap-0 p-0 text-black h-6 w-fit ml-2 mr-2 justify-end pr-1">
            {talent.requirements?.map((req, i) => (
              <div key={i} className={`text-xs ml-1 mr-1 ${req.value == 0 ? 'hidden' : 'flex'}`}>
                <div className={` p-0.5`}>{svgIcons(req.attribute)}</div>
                <div className="text-[1.2em] self-center font-bold ">{req.value}</div>
              </div>
            ))}
          </div>
          <div className={" ml-2 mr-2"} onClick={() => removeItem(talent.id)}>
            X
          </div>
        </div>
        </div>

      </div>

      {expandedId[talent.id] && (
        <div className="p-2 bg-orange-100 rounded-b-md">
          <div className="text-sm whitespace-pre-line text-left">{talent.description}</div>
        </div>
      )}
    </div>
  );
};
export default TalentList;
