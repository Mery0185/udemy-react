import ListIitem from "../list-item/ListItem";
import "./EmployersList.css"

export default function EmployersList({data}) {

  const elements = data.map(item => {

    const {id, ...itemProps} = item;
    return (
      <ListIitem key={id} {...itemProps}/>
    )
  })
  return (
    <ul className="app-list list-group">
        {elements}
    </ul>
  );
}
