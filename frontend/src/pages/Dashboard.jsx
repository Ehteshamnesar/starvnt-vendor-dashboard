import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import StatCard from "../components/StatCard";

function Dashboard() {

    const [stats, setStats] = useState({
        total_inquiries: 0,
        pending: 0,
        accepted: 0,
        completed: 0,
    });

    const [inquiries, setInquiries] = useState([]);

    useEffect(() => {
        fetchDashboard();
        fetchInquiries();
    }, []);

    const fetchDashboard = async () => {

        try {

            const token = localStorage.getItem("access");

            const response = await axiosInstance.get("dashboard/", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setStats(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const fetchInquiries = async () => {

        try {

            const token = localStorage.getItem("access");

            const response = await axiosInstance.get("inquiries/", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setInquiries(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container-fluid">

            <div className="mb-4">

                <h2 className="fw-bold">
                    Welcome Back 👋
                </h2>

                <p className="text-muted">
                    Here's an overview of your bookings.
                </p>

            </div>

            <div className="row g-4">

                <StatCard title="Total Inquiries" value={stats.total_inquiries} />
                <StatCard title="Pending" value={stats.pending} />
                <StatCard title="Accepted" value={stats.accepted} />
                <StatCard title="Completed" value={stats.completed} />

            </div>

            <div className="card shadow mt-5">

                <div className="card-header bg-primary text-white">

                    <h4>Recent Event Inquiries</h4>

                </div>

                <div className="card-body">

                    <table className="table table-hover">

                        <thead>

                            <tr>

                                <th>Customer</th>
                                <th>Email</th>
                                <th>Event</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Budget</th>

                            </tr>

                        </thead>

                        <tbody>

                            {inquiries.map((item) => (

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
                                                    : "badge bg-primary"
                                            }
                                        >
                                            {item.status}
                                        </span>

                                    </td>

                                    <td>₹ {item.budget}</td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;