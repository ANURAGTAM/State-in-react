
 const Book=(a)=>{
  alert(a)
}



function EventandFunction() {
  function fruits() {
    //  ye kya hua definition
    alert('Apple');
  }

  function table(name) {
    alert(name);
  }

  // ARROW fUNCTION with argument
  const Book=(name)=>{
    alert(name)
  }

  return (
    <>
      {/* this is definition passs call  */}
      <button onClick={fruits}>click</button>

      <button onClick={() => table('baby')}>baby</button>
      <button onClick={()=>Book("English")}>Book</button>
      <button onClick={()=>Boo("hindi")}>BOO</button>
    </>
  );
}
export default EventandFunction;
