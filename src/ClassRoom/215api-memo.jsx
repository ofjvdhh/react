// когда родитель перерисовывется
// внтурений стей 
// пропсы меняются 

// когда ренедринг происзодит
// use colber не когда не добавлять 
// use colber всега добавлять

import { memo } from 'react';

const Child = memo(function Child({ name }) {
  console.log('child render');
  return <h3>Hello {name}!</h3>;
});

export default Child;