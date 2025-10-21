import {NavLink } from "react-router-dom";
import DropdownItem from "./SubComponents/DropdownItem";
import React, {useState} from 'react'; 


const TopMenu = () => {
    const [game, openGame] = useState(false);
    const [rules, openRules] = useState(false);
    const [tools, openTools] = useState(false);

    return(
        <>
        <nav>
            <div className="flex w-fit gap-2">
                <NavLink id="menu-button" to="/races">Races</NavLink>
                <NavLink id="menu-button" to="/">Home</NavLink>
                <div className="hover:text-stone-50 cursor-pointer" onMouseEnter={() => openGame(true)} onMouseLeave={() => openGame(false)}>
                    Game
                    <div className={`dropdown-menu ${game ? 'flex flex-col' : 'hidden'} absolute`} >
                        <ul className="bg-gray-700 border rounded-sm border-slate-600">
                            <DropdownItem title="Classes" path="/gameclasses"/>
                            <DropdownItem title="Talents" path="./talents"/>
                            <DropdownItem title="Characters" path="/characters" />
                        </ul>
                    </div>
                </div>
                <div className="hover:text-stone-50 cursor-pointer" onMouseEnter={() => openRules(true)} onMouseLeave={() => openRules(false)}>
                    Rules
                    <div className={`${rules ? 'flex flex-col' : 'hidden'} absolute`} >
                        <ul className="bg-gray-700 border rounded-sm border-slate-600">
                            <DropdownItem title="Basic" path="/basicrules"/>
                            <DropdownItem title="Combat" path="/combatrules"/>
                        </ul>
                    </div>
                </div>
                <div className="hover:text-stone-50 cursor-pointer" onMouseEnter={() => openTools(true)} onMouseLeave={() => openTools(false)}>
                    Tools
                    <div className={`dropdown-menu ${tools ? 'flex flex-col' : 'hidden'} absolute`} >
                        <ul className="bg-gray-700 border rounded-sm border-slate-600">
                            <DropdownItem title="CardGen" path="/cardgen"/>
                            <DropdownItem title="CombatTracker" path="/combattracker"/>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>

        </>
    )
}



export default TopMenu;
