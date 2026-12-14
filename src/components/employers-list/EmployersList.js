import ListIitem from "../list-item/ListItem";
import "./EmployersList.css"

export default function EmployersList({data, onDelete}) {

  const elements = data.map(item => {

    const {id, ...itemProps} = item;
    return (
      <ListIitem 
      key={id} 
      {...itemProps}
      onDelete={()=> onDelete(id)}/>
    )
  })
  return (
    <ul className="app-list list-group">
        {elements}
    </ul>
  );
}
