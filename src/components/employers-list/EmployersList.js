import ListIitem from "../list-item/ListItem";
import "./EmployersList.css"

export default function EmployersList() {
  return (
    <ul className="app-list list-group">
        <ListIitem />
        <ListIitem />
        <ListIitem />
    </ul>
  );
}
