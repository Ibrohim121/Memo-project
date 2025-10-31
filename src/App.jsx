import React, { useState } from 'react';

const Child = React.memo(({ text }) => {
  console.log('Child rendered');
  return <p>{text}</p>;
});

const App = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <br />
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something"
      />
      <Child text={text} />
    </div>
  );
};

export default App;