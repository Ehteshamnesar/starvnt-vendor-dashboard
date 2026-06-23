import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await axiosInstance.post("login/", {

                username,

                password,

            });

            localStorage.setItem(
                "access",
                response.data.access
            );

            localStorage.setItem(
                "refresh",
                response.data.refresh
            );

            alert("Login Successful");

            navigate("/dashboard");

        }

        catch (error) {
            console.log(error.response);

            alert(JSON.stringify(error.response.data));
        }

    };

    return (

        <div
            style={{
                width: "400px",
                margin: "100px auto",
            }}
        >

            <h2>Vendor Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="text"
                    placeholder="Username"
                    className="form-control mb-3"
                    value={username}
                    onChange={(e) =>
                        setUsername(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="form-control mb-3"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button
                    className="btn btn-primary w-100"
                >
                    Login
                </button>

            </form>

        </div>

    );
}

export default Login;