import { useContext } from 'react';
import { Context } from './208hooks_context.jsx';

const BigBoxes = () => {
  return (
    <div>
      <MiddleBox />
    </div>
  );
};

const MiddleBox = () => {
  return (
    <div>
      <SmallBox />
      <SmallBox />
    </div>
  );
};

const SmallBox = () => {
  const name = useContext(Context);
  return (
    <div>
      <p>I am {name}</p>
    </div>
  );
};


const Parent = () => {
  return (
    <div>
      <Daughter />
    </div>
  );
};

const Daughter = () => {
  return (
    <div>
      <Grandson />
    </div>
  );
};

const Grandson = () => {
  const age = useContext(Context) / 2;
  return (
    <div>
      <p>I am {age} yrs old</p>
    </div>
  );
};

export { Parent, BigBoxes };
export default BigBoxes;