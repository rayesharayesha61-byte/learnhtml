import { useState } from 'react';
function Counter() {
    const [count, setCount] = useState(0);
    return (
        <div>
<p>Clicked:{count}</p>
<button onClick={()=> setCount(count+1)}>Click me</button>
</div>
    );
}
export default Counter;