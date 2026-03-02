import React from 'react';
import logo from './logo.svg';
import './App.css';
import { PersonScore } from './PersonScore';

function App() {
  const [closable, setClosable] = React.useState(false);

  //closable =false; //this is not allowed because state variables are read only
  //by using the setClosable function, we can update the value of closable and trigger a re-render of the component
  //setClosable(true); //this will update the value of closable to true and trigger a re-render of the component

  //setClosable is triggered by an event handler, in this case, a button click
  //react hooks should not be called conditionally, they should be called at the top level of the component, not inside loops, conditions, or nested functions. This is because hooks rely on the order in which they are called to maintain state and other internal data. If hooks are called conditionally, it can lead to bugs and unexpected behavior.
  //if (closable) {
  //  const [count, setCount] = React.useState(0); //this is not allowed because hooks cannot be called conditionally
  //}
  //hooks should not be initialized conditionally, they should be initialized at the top level of the component, not inside loops, conditions, or nested functions. This is because hooks rely on the order in which they are called to maintain state and other internal data. If hooks are initialized conditionally, it can lead to bugs and unexpected behavior.
  return (
    <div className="App">
      <PersonScore></PersonScore>
    </div>
  );
}

export default App;
