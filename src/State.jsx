import { useState } from 'react';

function cury() {
  const [fruite, setFruite] = useState('Apple');
  const [count, setCount] = useState(0);

  const handleFrute = () => {
    setFruite('Bananas');
  };
  const handleCt = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h1>hello</h1>
      <h3>{fruite}</h3>
      <button onClick={handleFrute}>change for </button>
      <br />
      <h4>{count}</h4>
      <button onClick={handleCt}>count</button>
    </div>
  );
}
export default cury;
