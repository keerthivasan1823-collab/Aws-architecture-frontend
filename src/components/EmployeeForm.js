import React, { useState } from "react";
import axios from "axios";

const API = process.env.REACT_APP_API_URL;

function EmployeeForm() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        salary: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(`${API}/employees`, form);

            alert("Employee Added Successfully");

            setForm({
                name: "",
                email: "",
                department: "",
                salary: ""
            });

            window.location.reload();

        } catch (error) {
            alert(error.response?.data?.message || "Error adding employee");
        }
    };

    return (
        <div>
            <h2>Add Employee</h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="email"
                    placeholder="Email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    name="department"
                    placeholder="Department"
                    value={form.department}
                    onChange={handleChange}
                    required
                />

                <input
                    name="salary"
                    type="number"
                    placeholder="Salary"
                    value={form.salary}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Add Employee</button>

            </form>
        </div>
    );
}

export default EmployeeForm;