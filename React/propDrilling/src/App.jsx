import Parent from "./Parent";

function App() {
  const name = "Rahul";

  return (
    <div>
      <h2>Prop Drilling Example</h2>

      <Parent name={name} />
    </div>
  );
}

export default App;