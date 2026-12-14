import { Component } from "react";

import AppInfo from "../app-info/AppInfo";
import SearchPanel from "../search-panel/SearchPanel";
import Filter from "../filter/Filter";
import EmployersList from "../employers-list/EmployersList";
import Form from "../form/Form";

import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
        data: [
            {name: "John", salary: 800, increase: true, id: 1, },
            {name: "Ann", salary: 6000, increase: true, id: 2, },
            {name: "Sam", salary: 1000, increase: false, id: 3, }
  ]
    }
    this.maxId = 4;
  }

deleteItem = (id) => {
  this.setState(({data}) => {
    // const index = data.findIndex(elem => elem.id === id);
    
    // const before = data.slice(0, index);
    // const after = data.slice(index + 1);
    // const newArray = [...before, ...after];

    return {
      data: data.filter(item => item.id !== id)
    }
  })
}

 addItem = (name, salary) => {
  const newItem = {
    name,
    salary,
    increase:false,
    id: this.maxId++
  }
this.setState(({data}) => {
  const newArr = [...data, newItem];
  return {
    data: newArr
  }
});

 }
  render () {
   return (
    <div className="app">
      <AppInfo />

      <div className="search-panel">
        <SearchPanel />
        <Filter />
      </div>

      <EmployersList 
      data={this.state.data}
      onDelete={this.deleteItem}/>
      
      <Form onAdd={this.addItem}/>
    </div>
  );
  }
  
}
export default App