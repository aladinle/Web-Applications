import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

const SignUpPage = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signup(values);
      navigate("/dashboard");
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthForm
        title="Start your Clean Eating journey"
        subtitle="Create an account to save your own recipes, log meals, and unlock personalized health insights."
        fields={[
          { name: "name", label: "Full Name", type: "text", placeholder: "Jane Doe" },
          { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
          { name: "password", label: "Password", type: "password", placeholder: "At least 6 characters" }
        ]}
        onSubmit={handleSubmit}
        submitLabel="Sign Up"
        values={values}
        setValues={setValues}
        error={error}
        loading={loading}
      />
      <p className="auth-switch">
        Already registered? <Link to="/login">Login here</Link>
      </p>
    </>
  );
};

export default SignUpPage;
