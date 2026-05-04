import { useState, useEffect } from "react";
import NewCharacterRace from "./SubComponents/NewCharacterRace";

const CharacterSelect = () => {
    const [characters, setCharacters] = useState([]);

    // useEffect (() => {
    //     fetch("http://localhost:5297/characters")
    //     .then ((res) => res.json())
    //     .then ((recievingData) => {
    //         setCharacters(recievingData);
    //         console.log("Received Data:", recievingData)
    //     })
    //     .catch((err) => {
    //         console.error("Error fetching data:", err);
    //       });
    // },[]);

    return(
        <>
        {characters?.map((c, index) => 
        <div key={index} className="flex flex-col gap-1">
            <div className="flex gap-2">
                <div>{c.Name}</div>
                <div>{c.Level}</div>
            </div>    
            <div>
                {/* {c.Art} */}
            </div>
            {c.Race}
        </div>
        )}

        <NewCharacterRace/>
        </>
    )
}

export default CharacterSelect;