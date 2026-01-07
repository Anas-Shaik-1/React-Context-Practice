# Learning to Use Redux

Install redux using

```bash
npm i @reduxjs/toolkit
npm i react-redux
```

steps involved in making a redux

1. configure store and export it
   as configureStore({reducer:{}})
2. wrap the App with provider

```js
import { provider } from "react-redux";
<Provider store={store}></Provider>;
```

3. create a redux state slice
   in separate file called counterSlice.js.

    Here export 3 things

    1. counterSlice
    2. counterSlice.actions
    3. counterSlice.reducer (default export)

    The counter Slice contains **name**, **initialState**, **reducers**

4. Register the slice in Store as by importing from features
    ```
    reducer:{
        counter:counterReducer
    }
    ```

Steps involved in making a redux

1. configure store and export it
   as configureStore({reducer:{}})
2. wrap the App with provider
   import {provider} from 'react-redux'
   <Provider store={store}>
   </Provider>
3. create a redux state slice
   in separate file called counterSlice.js
4. name,initialState,reducers
5. export default slice.reducer, export slice.actions,
6. use useSelector for getting the values from the store and useDispatch for setting the state
