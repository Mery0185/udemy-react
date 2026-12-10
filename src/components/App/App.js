import AppInfo from "../app-info/AppInfo";
import SearchPanel from "../search-panel/SearchPanel";
import Filter from "../filter/Filter";
import EmployersList from "../employers-list/EmployersList";
import Form from "../form/Form";
import "./App.css";

export default function App() {

  const data = [
    {name: "John", salary: 800, increase: true},
    {name: "Ann", salary: 6000, increase: true},
    {name: "Sam", salary: 1000, increase: false}
  ]
  return (
    <div className="app">
      <AppInfo />

      <div className="search-panel">
        <SearchPanel />
        <Filter />
      </div>

      <EmployersList data={data}/>
      <Form />
    </div>
  );
}
