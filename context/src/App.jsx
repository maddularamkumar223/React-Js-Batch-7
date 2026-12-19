
import Parent1 from "./parent1/Parent1";
import Parent2 from "./parent2/Parent2";

const App = () => {
    let message ="Today we are learning context" 
  return (
    <div>
      <Parent1 message={message} />
      <Parent2 message={message} />
    </div>
  );
};

export default App;
