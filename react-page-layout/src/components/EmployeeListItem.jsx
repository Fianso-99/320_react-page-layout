


function EmployeeListItem({ name, title, img }) {
  return (
    <div className="employee-item">
      <img src={img} alt={name} className="avatar-img" />
      <div className="info">
        <h4 style={{ margin: 0 }}>{name}</h4>
        <p style={{ margin: 0, color: "gray" }}>{title}</p>
      </div>
    </div>
  );
}
export default EmployeeListItem;