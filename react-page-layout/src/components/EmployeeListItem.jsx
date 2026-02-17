function EmployeeListItem({ name, title }) {
  return (
    <div className="employee-item">
      <div className="avatar"></div>
      <div className="info">
        <h4>{name}</h4>
        <p>{title}</p>
      </div>
    </div>
  );
}
export default EmployeeListItem;