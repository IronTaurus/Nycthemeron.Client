import {NavLink } from "react-router-dom";
import DropdownItem from "./SubComponents/DropdownItem";
import React, {useState} from 'react'; 
import Login from "./Login";
import {user_ico} from "../assets/Icons/index";


const TopMenu = () => {
    const [game, setGame] = useState(false);
    const [rules, setRules] = useState(false);
    const [tools, setTools] = useState(false);
    const [login, setLogin] = useState(false)

    const openLogin = () => {
        setLogin((prev) => !prev);
      };

    return(
        <>
        <nav className="flex w-full justify-between items-center">
            <div className="w-[15%]"> {/*Left Side */}

            </div>
            <div className="flex w-fit gap-2 w-[70%]">{/*Center*/}
                <NavLink id="menu-button" to="/races">Races</NavLink>
                <NavLink id="menu-button" to="/">Home</NavLink>
                <div className="hover:text-stone-50 cursor-pointer" onMouseEnter={() => setGame(true)} onMouseLeave={() => setGame(false)}>
                    Game
                    <div className={`dropdown-menu ${game ? 'flex flex-col' : 'hidden'} absolute`} >
                        <ul className="bg-gray-700 border rounded-sm border-slate-600">
                            <DropdownItem title="Classes" path="/gameclasses"/>
                            <DropdownItem title="Talents" path="/talents"/>
                            <DropdownItem title="Characters" path="/characters" />
                        </ul>
                    </div>
                </div>
                <div className="hover:text-stone-50 cursor-pointer" onMouseEnter={() => setRules(true)} onMouseLeave={() => setRules(false)}>
                    Rules
                    <div className={`${rules ? 'flex flex-col' : 'hidden'} absolute`} >
                        <ul className="bg-gray-700 border rounded-sm border-slate-600">
                            <DropdownItem title="Basic" path="/basicrules"/>
                            <DropdownItem title="Combat" path="/combatrules"/>
                        </ul>
                    </div>
                </div>
                <div className="hover:text-stone-50 cursor-pointer" onMouseEnter={() => setTools(true)} onMouseLeave={() => setTools(false)}>
                    Tools
                    <div className={`dropdown-menu ${tools ? 'flex flex-col' : 'hidden'} absolute`} >
                        <ul className="bg-gray-700 border rounded-sm border-slate-600">
                            <DropdownItem title="CardGen" path="/cardgen"/>
                            <DropdownItem title="CombatTracker" path="/combattracker"/>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="w-[15%] relative flex justify-end">{/*Right Side*/}
                <img src={user_ico} className="cursor-pointer w-7 h-7 rounded-full
                    hover:shadow-[0_0_6px_3px_rgba(203,213,225,0.5)]
                    transition-shadow duration-300" 
                    onClick={() => setLogin(!login)}>
                </img>
                <div className={`fixed top-12 right-0 shadow-lg transition-transform duration-300 ease-in-out 
                ${login ? 'translate-x-1' : 'translate-x-full'}`}>
                    <Login/>
                </div>
                
            </div>
        </nav>

        </>
    )
}



export default TopMenu;
