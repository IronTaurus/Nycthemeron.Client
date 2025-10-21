import { useEffect, useState } from "react";
import DropdownMddle from "./SubComponents/DropdownMiddle";

const AddTalent = () => {
  const [requirements, setRequirements] = useState({
    Agility: {state: false, Name: "Agility", value: 0},
    Body: {state: false, Name: "Body", value: 0},
    Mind: {state: false, Name: "Mind", value: 0},
    Mystic: {state: false, Name: "Mystic", value: 0},
    Presence: {state: false, Name: "Presence", value: 0},
  });

  const [description, setDescription] = useState("");
  const [name, setName] = useState("");
  const [tp, setTp] = useState(0);

  const [talent, setTalent] = useState({
    Title: "",
    TalentTypes: [],
    Cost: 0,
    Description: "",
    Requirements: [],
  })

  useEffect(()=> {
    console.log("Object:", talent)
  }, [talent])

  const handleSubmit = async () => {

 const talentToSend = {
    Title: name,
    Cost: tp,
    Description: description,
    TalentTypes: Object.values(requirements)
      .filter(req => req.state)
      .map(req => ({
        Id: 0,
        Name: req.Name
      })),
    Requirements: Object.values(requirements)
      .filter(req => req.state)
      .map(req => ({
        Id: 0,
        Attribute: req.Name,
        Value: req.value
      })),
  };

  console.log("Submitting talent:", talentToSend);
 

    try {
    const response = await fetch("http://localhost:5297/talents", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(talentToSend), // use local object, not stale state
    });

    if (response.ok) {
      const createdTalent = await response.json();
      console.log("Talent created:", createdTalent);
      alert("Talent created successfully!");
    } else {
      const errorText = await response.text();
      console.error("Error creating talent:", errorText);
      alert("Failed to create talent: " + errorText);
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Error creating talent: " + error.message);
  }
};

  return (
    <div className="flex flex-col gap-2 bg-stone-600 p-2">
      <div className="flex gap-2 justify-center">
        <h2>Name</h2>
        <input
          type="text"
           value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-stone-100 rounded-sm text-black w-80"
        ></input>
                <h2>TP</h2>
        <input
          type="number"
          value={tp}
          onChange={(e) => setTp(Number(e.target.value))}
          className="bg-stone-100 rounded-sm text-black w-10 text-center"
        ></input>
      </div>
      <div className="flex gap-2 justify-center">
        {Object.keys(requirements).map((attribute) => (
          <label key={attribute} className="flex items-center space-x-2">
            <span>{attribute}</span>
            <input
              type="checkbox"
              checked={requirements[attribute].state}
              onChange={(e) =>
                setRequirements((prev) => ({
                  ...prev,
                  [attribute]: {...requirements[attribute], state: e.target.checked},
                }))
              }
            />
          </label>
        ))}
      </div>
      <div className="">
        <h2 className="">Requirements</h2>
        <div className="flex gap-4 justify-center">
          {Object.keys(requirements).map((attribute, index) => (
            <label key={index}
              className={`flex items-center gap-2 transition-all duration-200 ${
                requirements[attribute].state ? "" : "hidden"
              }`}
            >
              <span className="capitalize">{requirements[attribute].Name}</span>
              <div className="self-center">
                <DropdownMddle options={Array.from({ length: 10 }, (_, i) => i + 1)}
                onChange={(e) => {
                  console.log("target", e);
                  const newReqs = {...requirements, [attribute]: {...requirements[attribute], value : e.value}}
                  setRequirements(newReqs);
              }}
                />
              </div>
            </label>
          ))}
        </div>
      </div>
      <div>
        <h2 className="">Description</h2>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="bg-stone-100 rounded-sm w-100  text-sm/6 text-black text-wrap wrap-break-word"
        ></textarea>
      </div>
          <button
      className="bg-blue-500 text-white px-4 py-2 rounded mt-4 w-50 self-center"
      onClick={handleSubmit}
    >
      Submit
    </button>
    </div>
  );
};

export default AddTalent;
