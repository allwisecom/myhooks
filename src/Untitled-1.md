linter -> ESlint by microsoft
point syntax mistakes
checks for spell mistakes

install ESLint from extensions -> check supported languages (ctrl + , -> enter eslint:probe)

install prettier for code format for vs code.

C:\Projects\ReactTraining\myhooks>npm i -D prettier

install prettier to available for your project

you can see this under devdependencies in package.json

devdependencies is for only development and for local.. not for production.

// telling eslint to use prettier for code formatting and to show prettier errors as eslint errors. Make sure this is always the last configuration in the extends array.

{
"printWidth": 100, //line wraps at 100 characters
"singleQuote": true, //use single quotes instead of double quotes
"semi": true, //add semicolons at the end of statements
"tabWidth": 2, //indent with 2 spaces
"trailingComma": "all", //add trailing commas wherever possible (including function parameters)
"endOfLine": "auto" //maintain existing line endings (mixed values within one file are normalised by looking at what's used after the first line)
}

ctrl + , -> settings

-> default formatter -> prettier

-> format on save -> check the checkbox

useState() hook - state changes are not immediated, they are rather batched
and updated just before the next UI render process.

Event -> State changes -> Component(Re-rending ) => UI change

useRef() hook - this hook return a value , which is persisted/memoized
thoughout the life cycle component , even if the component rerenders.

Syntax:

const ref = useRef(initialvalue);

#to access the value of ref, we can use the .current property
#console.log(ref.current)
#ref.current ='some new value'

#useMemo() - Memoize values. for eg - value returned by a function - performance hook

useMemo(() => {}, []) - memo function inside this usememo. This dont execute when component renders first time. this runs whenever dependencies changes only ..

useEffect(() => {}, []) - effect function inside the useEffect() , this executes when component renders/loades also when dependecies changes

#userCallBack() - memoize a function , so that it isnt re-create the function on each re-render.

syntax:

useCallback(() => {}, []) // call back function it is..

//child components unneccessarily re rendered - memo() inbuild method in react.

Routing

-> React Router
Declaring routes
Create navigation
Use nested routes
Use route params - useParams()
error page
index routes
search parameters
navigation programatically - useNavigate() - hook
form navigation

lazy loading - suspense & await.

useState -> its not immediate change, it is just before component render

useReducer -> when the new state change is based on existing state, you want calculate - immediate change

useState () - updated state immediately - no - before next render.

useReducer() - immediate changes. - new state depends on an 'Earlier state'

// events -> State (change) -> components(re-render) -> UI update

// useReducer - oesnt wait for the update just before the next render - way before that -- immediate
// used in cases where your new state is 'based on an old state(real-time,immediate,precise,safe)'.

Install redux dev tools extension for chrome .. --------------->
