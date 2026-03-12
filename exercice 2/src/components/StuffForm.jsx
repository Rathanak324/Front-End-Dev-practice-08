import { useState } from "react";

export default function StuffForm( {Summiting} ) {

  const [Name, setName] = useState();
  const [Value, setValue] = useState();

  function getName(event){
    setName(event.target.value);
  }

  function getValue(e){
    setValue(e.target.value);
  }

  function OnSummit(e){
    e.preventDefault();
    Summiting(Name, Value);
  }


  return (
    <form className="stuff-form">
      <p>Stuff name</p>
      <input type="search" placeholder="Banana" onChange={getName} />

      <p>Stuff price</p>
      <input type="search" placeholder="15" onChange={getValue}/>

      <button onClick={OnSummit}>Add Stuff</button>
    </form>
  );

}
