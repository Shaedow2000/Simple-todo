import Button from "./Button";
import "./components.css";

function Section({ items }) {
  let list = items.map((item) => (
    <div
      className="section"
      key={item.title}
      style={
        item.completed
          ? { border: "solid 4px green" }
          : { border: "solid 4px red" }
      }
    >
      <h3>{item.title}</h3>
      <Button to={null} value={item.completed ? "Mark todo" : "Mark done"} />
    </div>
  ));

  return <div className="items-holder">{list}</div>;
}

export default Section;
