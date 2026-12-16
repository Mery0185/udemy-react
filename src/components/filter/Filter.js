import "./Filter.css"

export default function Filter(props) {

  const buttonsData = [
    {name: "all", label: "Все сотрудники", colored: false},
    {name: "like", label: "На повышение", colored: true},
    {name: "moreThan1000", label: "З/П больше 1000$", colored: true},
  ];

  const buttons = buttonsData.map(({name, label, colored}) => {

    const active = props.filter === name;
    const clazz = active ? "btn-light" : "btn-outline-light"
    return (
       <button 
         className={`btn ${clazz}`}
         key={name}
         type="button"
         onClick={() => props.onFilterSelect(name)}
         style={colored ? {color: "red"} : null}>
            {label}
       </button>
    )
  })

  return (
  <div 
      className="btn-group">
        {buttons}
      
      </div>
);
}
