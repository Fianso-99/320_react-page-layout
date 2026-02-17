import EmployeeListItem from "./EmployeeListItem";

function EmployeeList() {
  return (
    <div className="employee-list">
      <EmployeeListItem name="James King" title="President and CEO" />
      <EmployeeListItem name="Julie Taylor" title="VP of Marketing" />
      <EmployeeListItem name="Eugene Wong" title="VP of Engineering" />
      <EmployeeListItem name="John Williams" title="VP of Sales" />
      <EmployeeListItem name="Ray Moore" title="VP of Operations" />
    </div>
  );
}
export default EmployeeList;