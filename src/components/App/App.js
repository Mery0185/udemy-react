import AppInfo from "../app-info/AppInfo";
import SearchPanel from "../search-panel/SearchPanel";
import Filter from "../filter/Filter";
import EmployersList from "../employers-list/EmployersList";
import Form from "../form/Form";
import "./App.css";

export default function App() {

  const data = [
    {name: "John", salary: 800, increase: true, id: 1, },
    {name: "Ann", salary: 6000, increase: true, id: 2, },
    {name: "Sam", salary: 1000, increase: false, id: 3, }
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
