import { memo } from 'react';

type Props = {
  onReset: () => void;
};

//without memo function

// export function Reset(props: Props) {
//   console.log('Reset component rendered');
//   return <button onClick={props.onReset}>reset</button>;
// }

//With memo function - avoid children component of rerendering.
//inputs = props -- memo() with usecallback()
//When input changes only then it should rerender.
//memo is a higher-order component that memoizes the result of a component, meaning that it will only re-render if its props change. In this case, the Reset component will only re-render if the onReset prop changes, which can help improve performance by preventing unnecessary re-renders of the Reset component when the PersonScore component re-renders due to state changes.
export const Reset = memo(function Reset(props: Props) {
  console.log('Reset component rendered');
  return <button onClick={props.onReset}>reset</button>;
});

//It will show in profiler under react dev tools.
Reset.displayName = 'Reset component'; //displayName is a property that can be set on a React component to give it a more descriptive name in the React DevTools. This can be helpful for debugging and understanding the component hierarchy when using memo, as it can make it easier to identify the component in the DevTools. In this case, setting Reset.displayName to 'Reset' will ensure that the component is displayed with the name 'Reset' in the DevTools, rather than a generic name like 'Memo(Reset)'.
