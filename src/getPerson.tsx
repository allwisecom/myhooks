//type shape of the Person is defined using a TypeScript type alias. The Person type has two properties: name, which is a string, and age, which is a number. This allows us to ensure that any object that we use as a Person will have the correct structure and types for its properties.

type Person = {
  name: string;
  age: number;
};

export function getPerson(): Promise<Person> {
  //Promise<Person> indicates that this function returns a promise that resolves to a Person object
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: 'John', age: 30 });
    }, 3000);
  });
}
//this function is thenable to be used in a React component to fetch a person's data and display it. For example, we could use the useEffect hook to call getPerson when the component mounts and store the result in state using the useState hook. This would allow us to display the person's name and age in the component once the data has been fetched.
