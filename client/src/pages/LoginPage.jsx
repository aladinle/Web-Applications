import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(values);
      navigate(location.state?.from?.pathname || "/dashboard");
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthForm
        title="Welcome back to Clean Eating"
        subtitle="Log meals, monitor your metrics, and keep your nutrition habits moving in the right direction."
        fields={[
          { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
          { name: "password", label: "Password", type: "password", placeholder: "Enter password" }
        ]}
        onSubmit={handleSubmit}
        submitLabel="Login"
        values={values}
        setValues={setValues}
        error={error}
        loading={loading}
      />
      <p className="auth-switch">
        Need an account? <Link to="/signup">Create one here</Link>
      </p>
    </>
  );
};

export default LoginPage;
