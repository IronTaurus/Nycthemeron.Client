import { useEffect, useState } from "react";
import TalentList from "./TalentList";

const Talents = () => {
  const [filteredList, setFilteredList] = useState([]);
  const [data, setData] = useState();

  useEffect(() => {
    fetch("http://localhost:5297/talents")
      .then((res) => res.json())
      .then((recievingData) => {
        setData(recievingData);
        console.log("Received Data:", recievingData);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }, []);

  const removeItem = async (id) => {
    console.log("Deleting ID:", id);
    if (!window.confirm("Are you sure you want to delete this talent?")) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5297/talents/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        console.log(`Talent with ID ${id} deleted successfully`);
        setData((prev) => prev.filter((talent) => talent.id !== id));
        alert("Talent deleted successfully!");
      } else if (response.status === 404) {
        alert("Talent not found.");
      } else {
        const errorText = await response.text();
        console.error("Error deleting talent:", errorText);
        alert("Failed to delete talent: " + errorText);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error deleting talent: " + error.message);
    }
  };

  const [targetData, setTargetData] = useState({
    Agility: false,
    Body: false,
    Mind: false,
    Mystic: false,
    Presence: false,
    Basic: false
  });
  useEffect(() => {
    const activeAttributes = Object.entries(targetData)
      .filter(([_, isSelected]) => isSelected)
      .map(([attr]) => attr);

    const filteredTalents =
      activeAttributes.length === 0
        ? []
        : data.filter((talent) =>
            talent.talentTypes?.some((type) =>
              activeAttributes.includes(type.name)
            )
          );
    setFilteredList(filteredTalents);
  }, [targetData, data]);
  const Attributes = Object.keys(targetData);

  return (
    <>
      <div className="flex gap-2 flex-wrap">
        {Attributes.map((attribute) => (
          <button
            key={attribute}
            onClick={() =>
              setTargetData((prev) => ({
                ...prev,
                [attribute]: !prev[attribute],
              }))
            }
            className={`p-2 rounded border border-orange-400 ${
              targetData[attribute]
                ? "bg-blue-600 text-white"
                : "bg-white text-black"
            }`}
          >
            {attribute}
          </button>
        ))}
      </div>
      <div className="flex w-fit overflow-y-auto h-200 m-4 ">
        <div
          className={`flex flex-col gap-2`}
        >
          {filteredList?.map((talent) => (
            <TalentList key={talent.id} talent={talent} removeItem={removeItem} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Talents;
