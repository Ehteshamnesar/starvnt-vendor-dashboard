import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Inquiries() {

    const [inquiries, setInquiries] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    const [formData, setFormData] = useState({
        customer_name: "",
        email: "",
        event_type: "",
        event_date: "",
        budget: "",
        status: "Pending",
        vendor: 3
    });

    useEffect(() => {
        fetchInquiries();
    }, []);

    const fetchInquiries = async () => {

        try {

            const token = localStorage.getItem("access");

            const response = await axiosInstance.get(
                "inquiries/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setInquiries(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("access");

            if (editingId) {

                await axiosInstance.put(
                    `inquiries/${editingId}/`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                alert("Inquiry Updated Successfully");

                setEditingId(null);

            } else {

                await axiosInstance.post(
                    "inquiries/",
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                alert("Inquiry Added Successfully");

            }

            setFormData({
                customer_name: "",
                email: "",
                event_type: "",
                event_date: "",
                budget: "",
                status: "Pending",
                vendor: 3
            });

            fetchInquiries();

        } catch (error) {

            console.log(error);

            alert("Operation Failed");

        }

    };

    const handleEdit = (item) => {

        setEditingId(item.id);

        setFormData({
            customer_name: item.customer_name,
            email: item.email,
            event_type: item.event_type,
            event_date: item.event_date,
            budget: item.budget,
            status: item.status,
            vendor: item.vendor
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this inquiry?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("access");

            await axiosInstance.delete(
                `inquiries/${id}/`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Inquiry Deleted Successfully");

            fetchInquiries();

        } catch (error) {

            console.log(error);

        }

    };

    const filteredInquiries = inquiries.filter((item) =>
        item.customer_name
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    return (

        <div className="container-fluid">

            <h2 className="mb-4">
                Inquiry Management
            </h2>

            <div className="card shadow mb-4">

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-4 mb-3">

                                <input
                                    type="text"
                                    name="customer_name"
                                    className="form-control"
                                    placeholder="Customer Name"
                                    value={formData.customer_name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <input
                                    type="text"
                                    name="event_type"
                                    className="form-control"
                                    placeholder="Event Type"
                                    value={formData.event_type}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <input
                                    type="date"
                                    name="event_date"
                                    className="form-control"
                                    value={formData.event_date}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <input
                                    type="number"
                                    name="budget"
                                    className="form-control"
                                    placeholder="Budget"
                                    value={formData.budget}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <select
                                    className="form-select"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                >

                                    <option value="Pending">
                                        Pending
                                    </option>

                                    <option value="Accepted">
                                        Accepted
                                    </option>

                                    <option value="Rejected">
                                        Rejected
                                    </option>

                                    <option value="Completed">
                                        Completed
                                    </option>

                                </select>

                            </div>

                        </div>

                        <button
                            className={
                                editingId
                                    ? "btn btn-warning"
                                    : "btn btn-primary"
                            }
                        >

                            {
                                editingId
                                    ? "Update Inquiry"
                                    : "Add Inquiry"
                            }

                        </button>

                    </form>

                </div>

            </div>

            <div className="card shadow">

                <div className="card-body">

                    <div className="mb-3">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search Customer Name..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                        />

                    </div>

                    <table className="table table-hover table-bordered">

                        <thead className="table-dark">

                            <tr>

                                <th>Name</th>
                                <th>Email</th>
                                <th>Event</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Budget</th>
                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                filteredInquiries.length > 0 ? (

                                    filteredInquiries.map((item) => (

                                        <tr key={item.id}>

                                            <td>{item.customer_name}</td>

                                            <td>{item.email}</td>

                                            <td>{item.event_type}</td>

                                            <td>{item.event_date}</td>

                                            <td>

                                                <span
                                                    className={
                                                        item.status === "Pending"
                                                            ? "badge bg-warning text-dark"
                                                            : item.status === "Accepted"
                                                            ? "badge bg-success"
                                                            : item.status === "Rejected"
                                                            ? "badge bg-danger"
                                                            : "badge bg-primary"
                                                    }
                                                >

                                                    {item.status}

                                                </span>

                                            </td>

                                            <td>
                                                ₹ {item.budget}
                                            </td>

                                            <td>

                                                <button
                                                    className="btn btn-warning btn-sm me-2"
                                                    onClick={() => handleEdit(item)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDelete(item.id)}
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            className="text-center"
                                        >

                                            No Inquiries Found

                                        </td>

                                    </tr>

                                )

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Inquiries;