// src/components/EmployeePage.jsx
import Header from "./Header";

function EmployeePage() {
  return (
    <div className="employee-page">
      {/* Title changed to "Employee" to match the mockup */}
      <Header title="Employee" />
      
      <div className="detail-info">
        {/* Profile Image - using the URL from your EmployeeList */}
        <img 
          src="https://i.pravatar.cc/150?u=2" 
          alt="Julie Taylor" 
          className="large-avatar" 
        />
        
        <div className="profile-text">
          <h2>Julie Taylor</h2>
          <p>VP of Marketing</p>
        </div>

        {/* This grid organizes the 4 buttons into the 2x2 layout */}
        <div className="contact-grid">
          <button className="contact-btn">Work Phone</button>
          <button className="contact-btn">Mobile Phone</button>
          <button className="contact-btn">Email</button>
          <button className="contact-btn">Pager</button>
        </div>
      </div>
    </div>
  );
}

export default EmployeePage;