import SummaryCards from "./components/SummaryCards";
import TransactionList from "./components/TransactionList";
import RoleSwitcher from "./components/RoleSwitcher";
import Insights from "./components/Insights";

function App() {
  return (
    <div className="p-6 space-y-6">
      <RoleSwitcher />
      <SummaryCards />
      <Insights />
      <TransactionList />
    </div>
  );
}

export default App;