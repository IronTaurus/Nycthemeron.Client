import { useEffect, useState } from "react"
import {add_ico} from "../assets/Icons/index"

const ItemList = () => {
    const [data, setData] = useState();
    const [meleeWeapons, setMeleeWeapons] = useState([]);

    //List behaviour
    const [openList, setOpenList] = useState(false);
    const [openWeapons, setOpenWeapons] = useState(false);
    const [openMelee, setOpenMelee] = useState(false);


    useEffect (() => {
        fetch("http://localhost:5297/items")
        .then ((res) => res.json())
        .then ((recievingData) => {
            setData(recievingData);
            console.log("Received Data:", recievingData)
        })
        .catch((err) => {
            console.error("Error fetching data:", err);
          });
    },[]);

    useEffect (() => {
        const filteredMelee = data?.filter(item => item.type === "Melee")
        setMeleeWeapons(filteredMelee);
    },[data])

    return(
        <div className="cursor-pointer" onMouseEnter={() => setOpenList(true)} onMouseLeave={() => setOpenList(false)}>
        <img src={add_ico}/>
        <div className={`${openList ? `flex` : `hidden`} flex-col bg-stone-800 text-left w-fit absolute pl-2 pr-2 hover:bg-stone-600 rounded-md`}>
            <div className="cursor-pointer" onMouseEnter={() => setOpenWeapons(true)} onMouseLeave={() => setOpenWeapons(false)}>
                <div className={""}>Weapons</div>
                <div  className={`${openWeapons ? `flex` : `hidden`} flex-col bg-stone-800 text-md text-left w-fit absolute ml-4 pr-2 pl-2 hover:bg-stone-700 rounded-md`}>
                    <div className="cursor-pointer" onMouseEnter={() => setOpenMelee(true)} onMouseLeave={() => setOpenMelee(false)}>
                        <div className={``}>Melee</div>
                        <div  className={`${openMelee ? `flex` : `hidden`} flex-col text-center text-sm w-30 absolute ml-4 pr-2 pl-2 gap-1`}>
                            {meleeWeapons?.map((w, index) => <div className="bg-stone-800 hover:bg-stone-700 rounded-md" key={index}>{w.title}</div>)}
                        </div>
                    </div>
                </div>
            </div>         
        </div>
    </div>
    );
}

export default ItemList;