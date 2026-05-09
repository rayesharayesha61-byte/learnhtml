
            import {useState} from 'react';

            function Welcome() {
                  const [visible, setVisible] = useState(true);

                return (
                    <div>
                  
<button onClick={() => setVisible(!visible)}>Toggle</button>
                    </div>
                );
            }

            export default Welcome;
        