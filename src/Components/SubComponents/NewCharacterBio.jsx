const NewCharacterBio = ({character, setCharacter}) => {
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setCharacter((prev) => ({
          ...prev,
          [name]: value,
        }));
      };

    return(
        <>
            <input type="text" name="Name" value={character.Name} onChange={handleChange}/>
            <input type="text" name="Race" value={character.Race} onChange={handleChange}/>
            <input type="text" name="Age" value={character.Age} onChange={handleChange}/>
            <input type="text" name="Sex" value={character.Sex} onChange={handleChange}/>
        </>
    )
}

export default NewCharacterBio;