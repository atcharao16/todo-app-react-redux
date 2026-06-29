
import { Provider } from 'react-redux';
import {Todos} from './todo-redux/index'
import {store} from './todo-redux/store'
function App() {
  return (
    <Provider store={store}>
      <Todos/>
    </Provider>
  );
}

export default App;
