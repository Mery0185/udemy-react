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
  ],
        term:"",
        filter: "all"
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
        return {...item, [prop]: !item[prop]}
      }
      return item;
    })
  }))
  }

  searchEmp = (items, term) => {
  if (term.length === 0) {
    return items;
  }

  return items.filter(item => {
    return item.name.indexOf(term) > -1
  })
  }
 
   onUpdateSearch = (term) => {
    this.setState({term});
   }

   filterPost = (items, filter) => {
    switch (filter) {
      case "like":
        return items.filter(item => item.like);
      case "moreThan1000":
        return items.filter(item => item.salary > 1000);
      default:
        return items  
    }
   }

   onFilterSelect = (filter) => {
    this.setState({filter})
   }

  render () {
    const {data, term, filter} = this.state;
    const employees = this.state.data.length;
    const increased = this.state.data.filter(item => item.increase).length;
    const visibleData = this.filterPost(this.searchEmp(data, term), filter);
   return (
    <div className="app">
      <AppInfo employees={employees} increased={increased} />

      <div className="search-panel">
        <SearchPanel onUpdateSearch={this.onUpdateSearch}/>
        <Filter filter={filter} onFilterSelect={this.onFilterSelect}/>
      </div>

      <EmployersList 
      data={visibleData}
      onDelete={this.deleteItem}
      onToggleProp={this.onToggleProp} />
      
      <Form onAdd={this.addItem}/>
    </div>
  );
  }
  
}
export default App