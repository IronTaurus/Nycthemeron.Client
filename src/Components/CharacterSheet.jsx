import styled from "styled-components";
import Textblock from './SubComponents/Sheet_Textblock';
import Attribute from './SubComponents/Sheet_Attributes';
import { agility_img, body_img, mind_img, mystic_img, presence_img } from "../assets/Sheet_Art/index";
import { useState } from "react";
import TextInput from "./SubComponents/TextInput";
import ItemList from "./ItemList";

const CharacterSheet = () => {
    // const PortraitFrame = styled.img`
    //     width: 8em;
    //     height: auto;
    // `

    const [hitpoints, setHitpoints] = useState({current: 0, max: 0, temp: 0});
    const [spirit, setSpirit] = useState({current: 0, max: 0});
    const [armor, setArmor] = useState({current: 0, base: 0, magical: 0});

    return(
        <div className="flex gap-8">
            <div className="flex flex-col">
                <div className="bg-stone-700 rounded-md p-2 w-30 h-45">
                    <div className="portrait-box">
                        {/* <PortraitFrame src={portrait_frame}/> */}
                    </div>
                </div>
                <div className="bg-stone-700 rounded-md p-2 w-30 h-45">
                    {/*This is the block for personal info such as Name, Race, Class, Religion, Level and Talent-points.*/}
                    {/* <PersonInfo/> */}
                </div>
                <div className="momentum-stats">
                    {/*This is the block for Initative and Movement value*/}
                    {/* <PlayerMomentum/> */}
                </div>
                <div className="condition-info">
                    {/*This is the block for character condition such as Death tokens, Life Tokens, Exhaustion and Permanent Conditions.*/}
                </div>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex justify-center gap-3">
                    {/*This is the block for the main attributes.*/}
                    <Attribute name="Agility" path={agility_img}/>
                    <Attribute name="Body" path={body_img}/>
                    <Attribute name="Mind" path={mind_img}/>
                    <Attribute name="Mystic" path={mystic_img}/>
                    <Attribute name="Presence" path={presence_img}/>
                </div>
                <div className="flex flex-col justify-center border border-1 border-slate-600 bg-stone-800 rounded-md p-2 w-fit">
                    {/*This is the block for the base stats such as Max Health, Current Health, Temp-Health Spirit, Armor, Current Armor and Temp-Armor.*/}
                    <div>
                        <h5 className="flex flex-col">Health</h5>
                        <div className="flex rounded-md text-sm justify-between gap-4 w-fit text-emerald-600">
                            <div className="flex gap-2">
                                Current
                                <TextInput
                                type="number"
                                min={0}
                                max={999}
                                color={'white'}
                                width={'2rem'}
                                align={'left'}
                                value={hitpoints.current}
                                onChange={(e) => setHitpoints((prev) => ({...prev,current: Number(e.target.value),}))}
                                className="place-self-center"
                                ></TextInput>
                            </div>
                            <div className="flex gap-2">
                                Max
                                <TextInput
                                type="number"
                                min={0}
                                max={999}
                                color={'white'}
                                width={'2rem'}
                                align={'left'}
                                value={hitpoints.max}
                                onChange={(e) => setHitpoints((prev) => ({...prev,max: Number(e.target.value),}))}
                                className="place-self-center"
                                ></TextInput>
                            </div>
                            <div className="flex gap-2">
                                Temp
                                <TextInput
                                type="number"
                                min={0}
                                max={999}
                                color={'white'}
                                width={'2rem'}
                                align={'left'}
                                value={hitpoints.temp}
                                onChange={(e) => setHitpoints((prev) => ({...prev,temp: Number(e.target.value),}))}
                                className="place-self-center"
                                ></TextInput>
                            </div>                                           
                        </div>

                    </div>
                    <div>
                        <h5 className="sheet-sub-title">Armor</h5>
                        <div className="flex rounded-md text-sm justify-between gap-4 w-fit text-amber-400">
                            <div className="flex gap-2">
                                Current
                                <TextInput
                                type="number"
                                color={'white'}
                                min={0}
                                max={999}
                                width={'2rem'}
                                align={'left'}
                                value={armor.current}
                                onChange={(e) => setArmor((prev) => ({...prev,current: Number(e.target.value),}))}
                                className="place-self-center"
                                ></TextInput>
                            </div>
                            <div className="flex gap-2">
                                Base
                                <TextInput
                                type="number"
                                min={0}
                                max={999}
                                color={'white'}
                                width={'2rem'}
                                align={'left'}
                                value={armor.base}
                                onChange={(e) => setArmor((prev) => ({...prev,base: Number(e.target.value),}))}
                                className="place-self-center"
                                ></TextInput>
                            </div>
                            <div className="flex gap-2">
                                Magical
                                <TextInput
                                type="number"
                                min={0}
                                max={999}
                                color={'white'}
                                width={'2rem'}
                                align={'left'}
                                value={armor.magical}
                                onChange={(e) => setArmor((prev) => ({...prev,magical: Number(e.target.value),}))}
                                className="place-self-center"
                                ></TextInput>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h5 className="sheet-sub-title">Spirit</h5>
                        <div>
                        <div className="flex rounded-md text-sm justify-between gap-4 w-fit text-sky-600">
                            <div className="flex gap-2">
                                Current
                                <TextInput
                                type="number"
                                min={0}
                                max={999}
                                color={'white'}
                                width={'2rem'}
                                align={'left'}
                                value={spirit.current}
                                onChange={(e) => setSpirit((prev) => ({...prev,current: Number(e.target.value),}))}
                                className="place-self-center"
                                ></TextInput>
                            </div>
                            <div className="flex gap-2">
                                Max
                                <TextInput
                                type="number"
                                min={0}
                                max={999}
                                color={'white'}
                                width={'2rem'}
                                align={'left'}
                                value={spirit.max}
                                onChange={(e) => setSpirit((prev) => ({...prev,base: Number(e.target.value),}))}
                                className="place-self-center"
                                ></TextInput>
                            </div>
                        </div>
                        </div>
                    </div>
                    
                </div>
                <div className="inventory-items">
                    <ItemList/>
                </div>
            </div>
            <div className="flex flex-col ">
                <div className="bg-stone-700 rounded-md p-2">
                    Talents and Traits
                    {/* <TalentList/> */}
                </div>
            </div>
        </div>

        
    )
}

export default CharacterSheet;