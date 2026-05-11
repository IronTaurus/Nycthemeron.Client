import { Agility_ico, Body_ico, Mind_ico, Mystic_ico, Presence_ico } from '../svgComponents/Svg_Icons'
import { useEffect, useState } from "react";


const RacePage = ({ race, raceList, confirmSelectedRace }) => {
  const [chooseHeritage, setChooseHeritage] = useState(false);
  const [chosenPositiveTrait, setChoosePositiveTrait] = useState(false);
  const [chosenNegativeTrait, setChooseNegativeTrait] = useState(false);
  const [chosenAttribute, setChooseAttribute] = useState(false);
  const [heritage, setHeritage] = useState();

  const attributeIcons = (target) => {
    const imageList = {
      Agility: <Agility_ico className={"text-green-600"} size={"30"} />,
      Body: <Body_ico className={"text-red-500"} size={"30"} />,
      Mind: <Mind_ico className={"text-blue-500"} size={"30"} />,
      Mystic: <Mystic_ico className={"text-purple-500"} size={"30"} />,
      Presence: <Presence_ico className={"text-yellow-500"} size={"30"} />
    }
    return imageList[target];
  }

  const [selectedOptions, setSelectedOptions] = useState({
    Race: race?.name,
    RaceFamily: "",
    ExpectedAgeSpan: race?.name === "Darkling" ? (heritage?.ageExpectancy ? heritage.ageExpectancy * 0.8 : race?.ageExpectancy) : race?.ageExpectancy,
    Size: race?.size,
    Attributes: race?.attributes,
    EncumbermentLimit: Math.round(race?.encumbermentLimit + (heritage?.encumbermentLimit ? heritage.encumbermentLimit * 0.5 : 0)),
    PositiveRacialTraits: race?.positiveRacialTraits,
    NegativeRacialTraits: race?.negativeRacialTraits,
    ChosenTalent: null,
  })

  const [viewTrait, setViewTrait] = useState({});
  const [viewUnique, setViewUnique] = useState({});

  const handleOptionChange = (key, value) => {
    setSelectedOptions(prev => ({
      ...prev,
      [key]: value
    }));
  };

  useEffect(() => {
    handleOptionChange("Race", race);
  }, [race]);

  const handleChooseRace = () => {
    console.log("Selection:", selectedOptions)
    // confirmSelectedRace(selectedOptions);
  };

  const toggleView = (id, state) => {
    setViewTrait((prev) => ({
      ...prev,
      [id]: state,
    }));
  };

  const toggleUnique = (id) => {
    setViewUnique((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div key={race?.id} className={`text-md flex pb-20 flex-col mt-8 ml-4 mr-4`}>
      <div className="flex flex-row gap-20">
        {/*Left Side*/}
        <div className="flex flex-col gap-2 w-[15%]">
          <div className="flex flex-row bg-stone-600 self-center w-48 h-60 border border-slate-400 rounded-md left-0">
            {/*Artwork*/}
          </div>
          <div className="flex flex-col text-center items-center">
            {race.name === "Darkling" &&
              <div
                onMouseEnter={() => setChooseHeritage(true)}
                onMouseLeave={() => setChooseHeritage(false)}
                className='flex relative'>
                <div className='
                        cursor-pointer relative z-10                 
                        p-1
                        hover:scale-105 
                        transition-transform
                        cursor-pointer
                        flex flex-row gap-2
                        '>
                  <div>
                    Heritage:
                  </div>
                  <div className="text-orange-200">
                    {heritage ? heritage.name : "Not Chosen"}
                  </div>
                </div>
                <div className={`
                        absolute 
                        left-full
                        bg-stone-700 
                        border border-orange-400 
                        rounded-bl-md
                        rounded-r-md
                        p-2 
                        shadow-lg 
                        w-40
                        z-50
                        ${chooseHeritage ? "flex flex-col justify-start" : "hidden"}`}>
                  {raceList?.filter(r => r.name !== "Darkling").map((race, index) => (
                    <div key={index} className={`hover:text-orange-300 cursor-pointer`}
                      onClick={() => {
                        setHeritage(race),
                          handleOptionChange("RaceFamily", race.name);
                      }

                      }>
                      {race.name}
                    </div>
                  ))}
                </div>
              </div>}
            <div className="flex gap-1">
              <span>Average Life Span:</span>
              {race.name === "Darkling" ?
                <h3 className="text-orange-200">{heritage?.ageExpectancy ? heritage.ageExpectancy * 0.8 : ""} years</h3>
                :
                <h3 className="text-orange-200">{race?.ageExpectancy || ""} years</h3>
              }
            </div>
            <div className="flex gap-1">Encumberment limit:
              <h3 className="text-orange-200">
                {Math.round(race?.encumbermentLimit + (heritage?.encumbermentLimit ? heritage.encumbermentLimit * 0.5 : 0))}
              </h3>
            </div>
            <div className="flex gap-1">Size:
              <h3 className="text-orange-200">{race?.size}</h3>
            </div>
          </div>

          <div className="flex flex-row gap-6 justify-center">
            {race?.attributes?.map((attr, index) =>
              <div key={index}>

                <div className="flex">
                  {/* <div className="text-orange-300 text-md">{attr.title}</div> */}
                  <div className="flex gap-1 items-center relative group">
                    {attributeIcons(attr.title)}
                    {/* Tooltip */}
                    <span
                      className="
                            absolute 
                            bottom-full 
                            left-1/2 
                            -translate-x-1/2
                            mb-1
                            px-2 py-1
                            text-sm
                            bg-stone-800
                            text-orange-200
                            border border-orange-400
                            rounded-md
                            whitespace-nowrap
                            opacity-0
                            group-hover:opacity-100
                            transition-opacity
                            pointer-events-none
                            z-50
                          "
                    >
                      {attr.title}
                    </span>
                    <h2 className="text-lg">{attr.value}</h2>
                  </div>
                </div>

              </div>
            )}
          </div>
          <div className='flex flex-col gap-2'>
            <div className="flex flex-col self-center">
              <h2 className="text-orange-200 text-md">Racial Traits</h2>
              {race.name === "Darkling" ?
                <div>
                  {race?.positiveRacialTraits?.map((trait) =>
                    <div key={trait.id} className="
                                    flex flex-col relative mt-2 overflow-visible text-sm
                                  ">
                      <h3 className={`
                                    cursor-pointer relative z-10                 
                                    p-1
                                    hover:scale-105 
                                    transition-transform
                                    cursor-pointer
                                    bg-stone-800
                                    border border-green-400 
                                    rounded-md
                                    w-30
                                    `}
                        onMouseEnter={() => toggleView(trait.id, true)}
                        onMouseLeave={() => toggleView(trait.id, false)}
                      >
                        {trait.title}
                      </h3>
                      {viewTrait[trait.id] && (
                        <div className="        
                                        absolute 
                                        left-full
                                        bg-stone-700 
                                        border border-green-400 
                                        rounded-bl-md
                                        rounded-r-md
                                        p-2 
                                        shadow-lg 
                                        w-40
                                        z-50">
                          {trait.description}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                :
                <div>
                  {race?.positiveRacialTraits?.map((trait) =>
                    <div key={trait.id} className="
                                  flex flex-col relative mt-2 overflow-visible text-sm
                                ">
                      <h3 className={`
                                  cursor-pointer relative z-10                 
                                  p-1
                                  hover:scale-105 
                                  transition-transform
                                  cursor-pointer
                                  bg-stone-800
                                  border border-green-400 
                                  rounded-md
                                  w-30
                                  `}
                        onMouseEnter={() => toggleView(trait.id, true)}
                        onMouseLeave={() => toggleView(trait.id, false)}
                      >
                        {trait.title}
                      </h3>
                      {viewTrait[trait.id] && (
                        <div className="        
                                      absolute 
                                      left-full
                                      bg-stone-700 
                                      border border-green-400 
                                      rounded-bl-md
                                      rounded-r-md
                                      p-2 
                                      shadow-lg 
                                      w-40
                                      z-50">
                          {trait.description}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              }

              <div>
                {race?.negativeRacialTraits?.map((trait) =>
                  <div key={trait.id} className="flex flex-col relative mt-2 text-xs">
                    <h3 className={`
                    cursor-pointer relative z-10                 
                    p-1
                    hover:scale-105 
                    transition-transform
                    cursor-pointer
                    bg-stone-800
                    border border-red-500 
                    rounded-md
                    w-30
                    `}
                      onMouseEnter={() => toggleView(trait.id, true)}
                      onMouseLeave={() => toggleView(trait.id, false)}
                    >{trait.title}
                    </h3>
                    {viewTrait[trait.id] && (
                      <div className="        
                        absolute 
                        left-full
                        bg-stone-700 
                        border border-red-500 
                        rounded-bl-md
                        rounded-r-md
                        p-2 
                        shadow-lg 
                        w-40
                        z-50">
                        {trait.description}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>
        {/*Right Side*/}
        <div className='flex flex-col gap-4'>
          <div>
          
            <div className="flex flex-col bg-stone-800 w-[85%] h-full p-6 self-center border border-stone-900 rounded-md">
            <h2 className="text-orange-200 text-md">Choosable starting talents</h2>
            <div className='self-center flex flex-row gap-4'>
              {race?.chooseableTalents?.map((talent) =>
                <div key={talent.id} className="
                    flex flex-col relative mt-2 overflow-visible text-sm
                  ">
                  <h3 className={`
                    cursor-pointer relative z-10                 
                    p-1
                    hover:scale-105 
                    transition-transform
                    cursor-pointer
                    bg-stone-800
                    border ${selectedOptions.ChosenTalent?.id === talent.id ? 'border-yellow-400' : 'border-white'} 
                    rounded-md
                    h-8
                    w-40
                    ${selectedOptions.ChosenTalent?.id === talent.id ? 'bg-stone-700' : ''}
                    `}
                    onMouseEnter={() => toggleView(talent.id, true)}
                    onMouseLeave={() => toggleView(talent.id, false)}
                    onClick={() => handleOptionChange("ChosenTalent", talent)}
                  >
                    {talent.title}
                  </h3>
                  {viewTrait[talent.id] && (
                    <div className="        
                        absolute 
                        mt-8
                        bg-stone-700 
                        border border-stone-900 
                        rounded-bl-md
                        rounded-r-md
                        p-2 
                        shadow-lg 
                        w-full
                        z-50">
                      {talent.description}
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="flex flex-row gap-4 self-center gap-4">

            </div>          
            </div>  
            <div className="flex flex-col bg-stone-800 w-[85%] h-full p-6 self-center border border-stone-900 rounded-md">
            <div className='self-center flex flex-row gap-4'>
              {race?.chooseableTalents?.map((talent) =>
                <div key={talent.id} className="
                    flex flex-col relative mt-2 overflow-visible text-sm
                  ">
                  <h3 className={`
                    cursor-pointer relative z-10                 
                    p-1
                    hover:scale-105 
                    transition-transform
                    cursor-pointer
                    bg-stone-800
                    border ${selectedOptions.ChosenTalent?.id === talent.id ? 'border-yellow-400' : 'border-white'} 
                    rounded-md
                    h-8
                    w-40
                    ${selectedOptions.ChosenTalent?.id === talent.id ? 'bg-stone-700' : ''}
                    `}
                    onMouseEnter={() => toggleView(talent.id, true)}
                    onMouseLeave={() => toggleView(talent.id, false)}
                    onClick={() => handleOptionChange("ChosenTalent", talent)}
                  >
                    {talent.title}
                  </h3>
                  {viewTrait[talent.id] && (
                    <div className="        
                        absolute 
                        mt-8
                        bg-stone-700 
                        border border-stone-900 
                        rounded-bl-md
                        rounded-r-md
                        p-2 
                        shadow-lg 
                        w-full
                        z-50">
                      {talent.description}
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="flex flex-row gap-4 self-center gap-4">

            </div>          
            </div>  
          </div>
        
            <div className="flex flex-col gap-2 self-center w-[85%]">

            <h2 className="text-2xl text-orange-400 mb-4">{race?.name}</h2>
            <div>
              <h3 className="text-orange-200 text-lg">Background</h3>
              {race?.background}
            </div>
            <div>
              <h3 className="text-orange-200 text-lg">Appearence</h3>
              {race?.appearence}
            </div>
            <div>
              <h3 className="text-orange-200 text-lg">Behaviour</h3>
              {race?.behaviour}
            </div>
            <div className="flex flex-row gap-4 justify-center">

            </div>
            <h2 className="text-orange-200 text-lg">Unique Traits</h2>
            <div className="flex flex-row justify-center gap-x-2 overflow-hidden">
              {race?.uniqueTraits?.map((trait) =>
                <div key={trait.id} className="flex-1 flex flex-col justify-start text-md">
                  <h3 className={`
                      relative
                      z-10                 
                      p-1
                      hover:scale-105 
                      transition-transform
                      cursor-pointer
                      text-orange-300
                      rounded-md
                      `}
                    onClick={() => toggleUnique(trait.id)}
                  >
                    {trait.title}
                  </h3>
                  {viewUnique[trait.id] && (
                    <div className="        
                          bg-stone-700 
                          border border-slate-700 
                          rounded-md
                          p-2 
                          shadow-lg 
                          w-fit
                          ">
                      {trait.description}
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="flex justify-center mt-8">
              <button
                onClick={handleChooseRace}
                className="
                        px-8 py-3
                        bg-orange-600
                        hover:bg-orange-700
                        border border-orange-400
                        rounded-md
                        text-white
                        font-bold
                        text-lg
                        transition-colors
                        cursor-pointer
                      "
              >
                Choose Race
              </button>
            </div>

          </div>
        </div>




      </div>
    </div>
  )
}
export default RacePage;