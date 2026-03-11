import { useEffect, useRef, useState, useReducer, useMemo, useCallback } from 'react';
import { getPerson } from './getPerson';
import { Reset } from './Reset';

type State = {
  name: string | undefined;
  score: number;
  loading: boolean;
};
//usestate
type Action =
  | { type: 'initialize'; name: string }
  | { type: 'increament' }
  | { type: 'decrement' }
  | { type: 'reset' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'initialize':
      return { ...state, name: action.name, loading: false };
    case 'increament':
      return { ...state, score: state.score + 1 };
    case 'decrement':
      return { ...state, score: state.score - 1 };
    case 'reset':
      return { ...state, score: 0 };
    default:
      return state;
  }
}

function sillyExpensiveFunction() {
  console.log('Executing silly expensive function');

  let sum = 0;

  for (let i = 0; i < 10000; i++) {
    sum += 1;
  }
  return sum;
}

export function PersonScore() {
  // const [name, setName] = useState<string | undefined>();
  // const [score, setScore] = useState(0);
  // const [loading, setLoading] = useState<boolean>(true);

  const [{ name, score, loading }, dispatch] = useReducer(reducer, {
    name: undefined,
    score: 0,
    loading: true,
  });

  //dispatch is like setter method which we use in useState, but here we have only one dispatch method for all the state variables and we can dispatch different actions to update the state based on the action type and payload.
  //dispatch --> reducer --> new state --> re-render
  const addButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    getPerson().then((person) => {
      dispatch({ type: 'initialize', name: person.name });
    });
  }, []);

  //then()
  // useEffect(() => {
  //   //fetch the person's score from an API or database
  //   //update the state with the fetched score
  //   getPerson().then((person) => {
  //     setLoading(false); //on console the value is true, but after loading the page value gets updated to UI
  //     setName(person.name);
  //     console.log('state values are: ', loading, name); // state changes are not immediately reflected in the console log because setState is asynchronous. When you call setName(person.name), it schedules an update to the name state variable, but it does not immediately change the value of name. Therefore, when you log the state values right after calling setName, you will see the old values of loading and name instead of the updated ones. To see the updated state values, you can use a useEffect hook that depends on the name state variable, or you can log the values inside the then() callback after setting the state.
  //   });
  // }, []); //the empty array as the second argument means that this effect will only run once, when the component mounts

  // async await // this wont work because useeffect allows only function as first parameter but here we have an async keyword first.
  //   useEffect(async () => {
  //     const person = await getPerson();
  //     console.log(person.name);
  //   });

  // async await
  // useEffect(() => {
  //   async function getThePerson() {
  //     const person = await getPerson();
  //     console.log(person.name);
  //   }
  //   getThePerson();
  // }, []);

  useEffect(() => {
    if (!loading) addButtonRef.current?.focus();
  }, [loading]);

  //const expensiveValue = sillyExpensiveFunction();

  const expensiveValue = useMemo(() => sillyExpensiveFunction(), []); //useMemo is a React hook that allows you to memoize the result of a function so that it is only re-computed when its dependencies change. In this case, the empty array as the second argument means that the expensiveValue will only be computed once, when the component mounts, and will not be re-computed on subsequent renders unless the dependencies change.

  //usecallback() is to memoize the function and not to re-create the function on re-render.
  //Memoize & need not to re create the function.
  // const handleReset = useCallback(() => {
  //   setScore(0);
  // }, []); //useCallback is a React hook that returns a memoized version of the callback function that only changes if one of the dependencies has changed. In this case, the empty array as the second argument means that the handleReset function will only be created once, when the component mounts, and will not be re-created on subsequent renders unless the dependencies change. This can help improve performance by preventing unnecessary re-renders of child components that depend on the handleReset function as a prop, such as the Reset component in this example.

  if (loading) {
    return <div>Loading...</div>;
  }

  // function handleReset() {
  //   setScore(0);
  // }

  // const handleReset = () => {
  //   setScore(0);
  // };

  return (
    <div>
      <h3>
        {name}'s score is {score}
      </h3>
      <p>Expensive value: {expensiveValue}</p>
      <button
        ref={addButtonRef}
        //onClick={() => setScore(score + 1)}
        onClick={() => dispatch({ type: 'increament' })}
      >
        add
      </button>
      <button
        //onClick={() => setScore(score - 1)}
        onClick={() => dispatch({ type: 'decrement' })}
      >
        subtract
      </button>
      {/* <button onClick={() => setScore(0)}>reset</button> */}
      <Reset //onReset={handleReset}
        onReset={() => dispatch({ type: 'reset' })}
      />
    </div>
  );
}

//useEffect is a React hook that allows you to perform side effects in function components. It takes a function as its first argument, which will be executed after the component renders. The second argument is an array of dependencies, which tells React when to re-run the effect. If the array is empty, the effect will only run once, when the component mounts. If the array contains variables, the effect will re-run whenever any of those variables change.
// When something happens outside the component then we want to execute when some local code conditionally

//useEffect(side effect, dependencies) -- It runs once when no dependencies are provided, it runs every time the component renders when no second argument is provided, and it runs only when the specified dependencies change when an array of dependencies is provided.

//useEffect runs twice in developemnt not in production because of React.StrictMode. StrictMode is a tool for highlighting potential problems in an application. It intentionally double-invokes certain lifecycle methods and effects to help identify side effects that may not be properly handled. This is done to ensure that components are resilient and can handle being mounted and unmounted multiple times without causing issues. In production, this double invocation does not occur, so useEffect will only run once as expected. after 18 version of react, useEffect runs twice in development mode to help identify potential issues with side effects. This is a deliberate design choice to encourage developers to write more robust and resilient code. In production mode, useEffect will only run once as expected.
