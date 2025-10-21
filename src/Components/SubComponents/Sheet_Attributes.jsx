import {agility_img, body_img, mind_img, mystic_img, presence_img} from '../../assets/Sheet_Art/index'
import { useState } from 'react';
import styled from "styled-components";
import TextInput from './TextInput';



const Attribute = (props) => {
     const [attrValue, setAttrValue] = useState(0);
      const [aspiration, setAspiration] = useState(0);


    return(
<div className="flex flex-col items-center">
  <h3 className="text-sm">{props.name}</h3>
  <div className="relative flex flex-col items-center">

    <img src={props.path} className="h-18 w-18" />
    {/*Input field set on top of the image.*/}
    <div className="absolute inset-0 flex justify-center items-center gap-2 ml-2 z-99">
        <TextInput
          type="number"
          width={'2rem'}
          height={'1.5rem'}
          fontSize={'1.4rem'}
          min={0}
          max={30}
          value={attrValue}
          onChange={(e) => setAttrValue(Number(e.target.value))}
          className=""
        ></TextInput>
        <TextInput
          type="number"
          min={0}
          max={30}
          value={aspiration}
          onChange={(e) => setAspiration(Number(e.target.value))}
          className=""
        ></TextInput>
    </div>
  </div>
</div>
        
    )
}

export default Attribute;