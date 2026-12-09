import React, { useEffect, useState } from "react";
import axios from "axios";

const API = process.env.REACT_APP_API_URL;

function EmployeeList() {

    const [employees, setEmployees] = useState([]);

    const getEmployees = async () => {
        const res = await axios.get(`${API}/employees`);
        setEmployees(res.data);
    };

    useEffect(() => {
        getEmployees();
    }, []);

    const deleteEmployee = async (id) => {

        if (!window.confirm("Delete employee?")) return;

        await axios.delete(`${API}/employees/${id}`);

        getEmployees();
    };

    return (
        <div>
            <h2>Employee List</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((emp) => (
                        <tr key={emp.id}>
                            <td>{emp.id}</td>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.department}</td>
                            <td>{emp.salary}</td>
                            <td>
                                <button onClick={() => deleteEmployee(emp.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeList;