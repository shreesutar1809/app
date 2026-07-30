import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import IMG from "../../assets/canvasCorner.jpeg";
function AdminLogin() {

    let navigate = useNavigate();
   

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        console.log(email, password);

        if (email.toLowerCase() === "admin@test.com" && password.toLowerCase() === "admin") {
            // alert("WELCOME")

            localStorage.setItem("isLoggedIn", true);

            navigate('/admin')
        } else
            alert("INVALID CREDENTIAL")

        setEmail("")
        setPassword("")
    };

    useEffect(() => {
        let user = localStorage.getItem("isLoggedIn");

        if (user) {
            navigate('/admin')
        }

    }, [])


    return (
        <>
            <section className="bg-light py-3 py-md-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
                            <div className="card border border-light-subtle rounded-3 shadow-sm">
                                <div className="card-body p-3 p-md-4 p-xl-5">
                                    <div className="text-center mb-3">
                                       
                                    </div>
                                    <img
                                          src={IMG}
                                          alt="Canvas Corner"
                                          width="100"
                                          height="70"
                                          className="rounded-circle me-2 " />
                                    <h2 className="fs-6 fw-normal  text-secondary mb-4">Sign in to your account</h2>
                                    <form action="#!">
                                        <div className="row gy-2 overflow-hidden">
                                            <div className="col-12">
                                                <div className="form-floating mb-3">
                                                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" name="email" id="email" placeholder="name@example.com" required />
                                                    <label for="email" className="form-label">Email</label>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-floating mb-3">
                                                    <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="form-control" name="password" id="password" placeholder="Password" required />
                                                    <label for="password" className="form-label">Password</label>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="d-grid my-3">
                                                    <button onClick={handleSubmit} className="btn btn-primary btn-lg" type="submit">Log in</button>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <p className="m-0 text-secondary text-center">Don't have an account? <a href="#!" className="link-primary text-decoration-none">Sign up</a></p>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default AdminLogin
