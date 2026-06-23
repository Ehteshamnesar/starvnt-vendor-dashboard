import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function VendorProfile() {

    const [profile, setProfile] = useState({
        vendor_name: "",
        category: "",
        phone: "",
        city: "",
        description: "",
        user: "",
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {

        try {

            const token = localStorage.getItem("access");

            const response = await axiosInstance.get("vendors/", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (response.data.length > 0) {
                setProfile(response.data[0]);
            }

        } catch (error) {

            console.log(error);

        }

    };

    const handleChange = (e) => {

        setProfile({
            ...profile,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("access");

            await axiosInstance.put(
                `vendors/${profile.id}/`,
                profile,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("Profile Updated Successfully");

        } catch (error) {

            alert("Update Failed");

        }

    };

    return (

        <div className="container-fluid">

            <h2 className="mb-4">
                Vendor Profile
            </h2>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">

                    <label>Vendor Name</label>

                    <input
                        className="form-control"
                        name="vendor_name"
                        value={profile.vendor_name}
                        onChange={handleChange}
                    />

                </div>

                <div className="mb-3">

                    <label>Category</label>

                    <input
                        className="form-control"
                        name="category"
                        value={profile.category}
                        onChange={handleChange}
                    />

                </div>

                <div className="mb-3">

                    <label>Phone</label>

                    <input
                        className="form-control"
                        name="phone"
                        value={profile.phone}
                        onChange={handleChange}
                    />

                </div>

                <div className="mb-3">

                    <label>City</label>

                    <input
                        className="form-control"
                        name="city"
                        value={profile.city}
                        onChange={handleChange}
                    />

                </div>

                <div className="mb-3">

                    <label>Description</label>

                    <textarea
                        rows="4"
                        className="form-control"
                        name="description"
                        value={profile.description}
                        onChange={handleChange}
                    />

                </div>

                <button className="btn btn-success">

                    Update Profile

                </button>

            </form>

        </div>

    );

}

export default VendorProfile;