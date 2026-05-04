import { useState, useEffect } from "react";
import NewCharacterBio from "./SubComponents/NewCharacterBio";

const NewCharacter = () => {
    const [selectBio, setSelectBio] = useState(false);
    const [selectRace, setSelectRace] = useState(false);
    const [selectTalent, setSelectTalent] = useState(false);


  const [Character, setCharacter] = useState({
    Name: "",
    Age: "",
    Race: "",
    Sex: "",
    Level: 1,
    Agility: { Title: "Agility", Value: 0, Aspiration: 0 },
    Body: { Title: "Body", Value: 0, Aspiration: 0 },
    Mind: { Title: "Mind", Value: 0, Aspiration: 0 },
    Mystic: { Title: "Mystic", Value: 0, Aspiration: 0 },
    Presence: { Title: "Presence", Value: 0, Aspiration: 0 },
    MaxHitpoints: 30,
    CurrentHitpoints: 30,
    TempHitpoints: 0,
    BaseArmor: 0,
    CurrentArmor: 0,
    MagicalArmor: 0,
    BaseSpirit: 30,
    CurrentSpirit: 30,
    Movement: 6,
    Initiative: 0,
    TalentPoints: 0,
  });

  useEffect(() => {
    console.log("Character updated:", character);
  }, [character]);

  useEffect(() => {
    console.log("Object:", talent);
  }, [talent]);

  const handleSubmit = async () => {
    const characterToSend = {
      Name: Name,
      Age: Age,
      Sex: Sex,
      Level: Level,
      Agility: Agility,
      Body: Body,
      Mind: Mind,
      Mystic: Mystic,
      Presence: Presence,
      MaxHitpoints: MaxHitpoints,
      CurrentHitpoints: CurrentHitpoints,
      TempHitpoints: TempHitpoints,
      BaseArmor: BaseArmor,
      CurrentArmor: CurrentArmor,
      MagicalArmor: MagicalArmor,
      BaseSpirit: BaseSpirit,
      CurrentSpirit: CurrentSpirit,
      Movement: Movement,
      Initiative: Initiative,
      TalentPoints: TalentPoints,
    };

    console.log("Submitting character:", characterToSend);

    try {
      const response = await fetch("/api/characters", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(characterToSend),
      });

      if (response.ok) {
        const createdTalent = await response.json();
        console.log("Character created:", createdTalent);
        alert("Character created successfully!");
      } else {
        const errorText = await response.text();
        console.error("Error creating Character:", errorText);
        alert("Failed to create Character: " + errorText);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error creating Character: " + error.message);
    }
  };

  return <>
  <NewCharacterBio character={character} setCharacter={setCharacter} />
  </>
};

export default NewCharacter;
