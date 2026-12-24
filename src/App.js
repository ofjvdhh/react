import './style.css';
import { Context } from './ClassRoom/208hooks_context.jsx';
import BigBoxes from './ClassRoom/209use_context.jsx';

function App() {
  return (
    <Context.Provider value="React">
      <div>
        <BigBoxes />
      </div>
    </Context.Provider>
  );
}

export default App;
