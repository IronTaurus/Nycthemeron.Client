import { useEffect, useState } from "react";
import RacePage from './RacePage';

const NewCharacterRace = () => {
    const [races, setRaces] = useState([]);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [prevIndex, setPrevIndex] = useState(null);
    const [direction, setDirection] = useState(null);
    const currentRace = races[currentIndex];

    const next = () => {
      if (currentIndex < races.length - 1) {
        setPrevIndex(currentIndex);
        setDirection("next");
        setCurrentIndex(i => i + 1);
      }
    };
  
    const prev = () => {
      if (currentIndex > 0) {
        setPrevIndex(currentIndex);
        setDirection("prev");
        setCurrentIndex(i => i - 1);
      }
    };

    const confirmSelectedRace = (raceOptions) => {

    }

    useEffect(() => {
        fetch("/api/race")
          .then((res) => res.json())
          .then((recievingData) => {
            setRaces(recievingData);
            console.log("Received Data:", recievingData);
          })
          .catch((err) => {
            console.error("Error fetching data:", err);
          });
      }, []);

    return(
    <div className="relative mx-auto h-[93vh] top-5">
      {/* Left button */}
      <button
        onClick={prev}
        disabled={currentIndex === 0}
        className=" absolute left-2 top-1/2 -translate-y-1/2
        w-8 h-12
        flex items-center justify-center
        bg-stone-800
        border border-orange-400
        rounded-full
        text-sm
        hover:bg-stone-700
        disabled:opacity-30
        z-20"
      >
        ◀
      </button>
{/* Top Quick Menu */}
<div className="fixed top-10 left-1/2 -translate-x-1/2 z-20 group">
  {/* Sliding menu */}
  <div className="
    flex flex-row gap-4
    justify-between
    w-fit
    bg-stone-700 
    border border-orange-300
    rounded-b-xl
    text-md
    p-2
    -translate-y-full
    group-hover:translate-y-0
    transition-transform duration-300 ease-in-out
  ">
    {races?.map((race, index) => (
      <div key={index} className={`hover:text-orange-300 cursor-pointer`} onClick={() => setCurrentIndex(index)}>
        {race.name}
      </div>
    ))}
  </div>

</div>
<div className="relative justify-self-center h-full w-[90%] min-h-[80vh] overflow-y-auto">

  {currentRace && (
      <RacePage race={currentRace} raceList={races} confirmSelectedRace={confirmSelectedRace}/>
  )}
</div>
    {/* Right button */}
      <button
        onClick={next}
        disabled={currentIndex === races.length - 1}
        className="absolute right-2 top-1/2 -translate-y-1/2
        w-8 h-12
        flex items-center justify-center
        bg-stone-800
        border border-orange-400
        rounded-full
        text-sm
        hover:bg-stone-700
        disabled:opacity-30"
      >
        ▶
      </button>
  </div>

    )
}

export default NewCharacterRace;