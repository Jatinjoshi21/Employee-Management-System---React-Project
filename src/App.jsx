import React, { use, useContext, useEffect, useState } from "react";
import Login from "./components/Auth/login.jsx";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard.jsx";
import AdminDashboard from "./components/Dashboard/AdminDashboard.jsx";
import { AuthContext } from "./context/AuthProvider.jsx";
import { getLocalStorage } from "./utils/localStorage.jsx";

const App = () => {
  const authData = useContext(AuthContext);

  const [loggedInUserData, setloggedInUserData] = useState(null);
  const [user, setuser] = useState("");

  useEffect(() => {
    if (authData) {
      const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

      if (loggedInUser) {
        setuser(loggedInUser.role);
        const employee = authData.employee.find(
          (e) => e.employeeId == loggedInUser.id
        );
        const admin = authData.admin.find((e) => e.adminId == loggedInUser.id);
        if (employee) {
          setloggedInUserData(employee);
        } 
        if(admin){
          setloggedInUserData(admin);
        }
      }
    }
  }, [authData]);

  const handleLogOut = () => {
    localStorage.removeItem("loggedInUser");
    setuser("");
    setloggedInUserData(null);
  };

  const handleLogin = (email, password) => {
    if (authData) {
      const admin = authData.admin.find(
        (e) => e.email === email && e.password === password
      );
      const employee = authData.employee.find(
        (e) => e.email === email && e.password === password
      );
      if (admin) {
        setuser("admin");
        setloggedInUserData(admin);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "admin", id: admin.adminId })
        );
      } else if (employee) {
        setuser("employee");
        setloggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", id: employee.employeeId })
        );
      } else {
        alert("Invalid Credentials");
      }
    }
  };

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user === "admin" ? (
        user == "admin" ? (
          <AdminDashboard data={loggedInUserData} handleLogOut={handleLogOut} />
        ) : null
      ) : user == "employee" ? (
        <EmployeeDashboard
          data={loggedInUserData}
          handleLogOut={handleLogOut}
        />
      ) : null}

      {/* <EmployeeDashboard/> */}
      {/* <AdminDashboard/> */}
    </>
  );
};

export default App;
