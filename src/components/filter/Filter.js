import "./Filter.css"

export default function Filter(props) {

  const buttonsData = [
    {name: "all", label: "Все сотрудники"},
    {name: "like", label: "На повышение"},
    {name: "moreThan1000", label: "З/П больше 1000$"},
  ];

  const buttons = buttonsData.map(({name, label}) => {

    const active = props.filter === name;
    const clazz = active ? "btn-light" : "btn-outline-light"
    return (
       <button 
         className={`btn ${clazz}`}
         key={name}
         type="button"
         onClick={() => props.onFilterSelect(name)}>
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
