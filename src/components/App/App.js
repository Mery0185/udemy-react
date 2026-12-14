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
            {name: "John", salary: 800, increase: true, like: true, id: 1, },
            {name: "Ann", salary: 6000, increase: true, like: false, id: 2, },
            {name: "Sam", salary: 1000, increase: false, like: false, id: 3, }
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
    like: false,
    id: this.maxId++
  }
this.setState(({data}) => {
  const newArr = [...data, newItem];
  return {
    data: newArr
  }
});
}

  onToggleProp = (id, prop) => {

  this.setState(({data}) => ({
    data: data.map(item => {
      if(item.id === id) {
        return {...item, [prop]: !item [prop]}
      }
      return item;
    })
  }))
  }


 
  render () {
    const employees = this.state.data.length;
    const increased = this.state.data.filter(item => item.increase).length;
   return (
    <div className="app">
      <AppInfo employees={employees} increased={increased} />

      <div className="search-panel">
        <SearchPanel />
        <Filter />
      </div>

      <EmployersList 
      data={this.state.data}
      onDelete={this.deleteItem}
      onToggleProp={this.onToggleProp} />
      
      <Form onAdd={this.addItem}/>
    </div>
  );
  }
  
}
export default App