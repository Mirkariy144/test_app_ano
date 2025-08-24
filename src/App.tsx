import "./App.css";
import { Filter } from "./components/filters/Filter";
import { Bills } from "./components/bills/Bills";
import { Invoices } from "./components/invoices/Invoices";
// import { Stack } from "./components/stack/Stack";

function App() {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "99vw",
        margin: "0 auto",
      }}
    >
      <Filter />
      {/* <Stack /> */}
      <Invoices />
      <Bills />
    </div>
  );
}

export default App;
