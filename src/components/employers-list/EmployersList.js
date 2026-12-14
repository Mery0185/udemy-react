import ListIitem from "../list-item/ListItem";
import "./EmployersList.css"

export default function EmployersList({data, onDelete, onToggleProp}) {

  const elements = data.map(item => {

    const {id, ...itemProps} = item;
    return (
      <ListIitem 
      key={id} 
      {...itemProps}
      onDelete={()=> onDelete(id)}
      onToggleProp={(e) => onToggleProp(id, e.currentTarget.getAttribute("data-toggle"))}/>
    )
  })
  return (
    <ul className="app-list list-group">
        {elements}
    </ul>
  );
}
