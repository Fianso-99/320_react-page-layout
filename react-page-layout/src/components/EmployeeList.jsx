
import EmployeeListItem from "./EmployeeListItem";

function EmployeeList() {
  const employees = [
    { name: "James King", title: "President and CEO", img: "https://i.pravatar.cc/150?u=1" },
    { name: "Julie Taylor", title: "VP of Marketing", img: "https://i.pravatar.cc/150?u=2" },
    { name: "Eugene Wong", title: "VP of Engineering", img: "https://i.pravatar.cc/150?u=3" },
    { name: "John Williams", title: "VP of Sales", img: "https://i.pravatar.cc/150?u=4" },
    { name: "Ray Moore", title: "VP of Operations", img: "https://i.pravatar.cc/150?u=5" }
  ];

  return (
    <div className="employee-list">
      {employees.map((emp, index) => (
        <EmployeeListItem key={index} name={emp.name} title={emp.title} img={emp.img} />
      ))}
    </div>
  );
}

export default EmployeeList;