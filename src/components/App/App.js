import AppInfo from "../app-info/AppInfo";
import SearchPanel from "../search-panel/SearchPanel";
import Filter from "../filter/Filter";
import EmployersList from "../employers-list/EmployersList";
import Form from "../form/Form";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <AppInfo />

      <div className="search-panel">
        <SearchPanel />
        <Filter />
      </div>

      <EmployersList />
      <Form />
    </div>
  );
}
