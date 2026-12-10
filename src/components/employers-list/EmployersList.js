import ListIitem from "../list-item/ListItem";
import "./EmployersList.css"

export default function EmployersList({data}) {

  const elements = data.map(item => {
    return (
      <ListIitem  {...item}/>
    )
  })
  return (
    <ul className="app-list list-group">
        {elements}
    </ul>
  );
}
