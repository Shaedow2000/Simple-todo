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
      <div className="section-buttons">
        <Button to={null} value={item.completed ? "Mark todo" : "Mark done"} />
        <Button to={`/task/${item.id}`} value={"view"} />
      </div>
    </div>
  ));

  return <div className="items-holder">{list}</div>;
}

export default Section;
