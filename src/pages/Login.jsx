import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [role, setRole] = useState("student");
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0 });
  const [answer, setAnswer] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // 🔐 CAPTCHA
  const generateCaptcha = () => {
    const n1 = Math.floor(Math.random() * 10) + 1;
    const n2 = Math.floor(Math.random() * 10) + 1;
    setCaptcha({ num1: n1, num2: n2 });
  };

  useEffect(() => {
    generateCaptcha();

    const savedUser =
      JSON.parse(localStorage.getItem("user") || "null");

    if (savedUser) {
      setEmail(savedUser.email);
    }
  }, []);

  const handleLogin = () => {

    const correctAnswer = captcha.num1 * captcha.num2;

    // ❌ CAPTCHA check
    if (parseInt(answer) !== correctAnswer) {
      alert("❌ CAPTCHA Incorrect");
      generateCaptcha();
      setAnswer("");
      return;
    }

    // ❌ Empty check
    if (!email || !password) {
      alert("Enter email & password");
      return;
    }

    // ❌ Gmail validation
    const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!gmailPattern.test(email)) {
      alert("Use valid Gmail");
      return;
    }

    // 🔥 EXISTING USER CHECK
    const existingUser =
      JSON.parse(localStorage.getItem("user") || "null");

    let userData;

    if (existingUser && existingUser.email === email) {
      userData = existingUser;
      alert(`Welcome back, ${existingUser.name}`);
    } else {
      userData = {
        name: email.split("@")[0],
        email: email
      };
    }

    // ✅ SAVE COMMON USER
    localStorage.setItem("role", role);
    localStorage.setItem("user", JSON.stringify(userData));

    // 🔥 IMPORTANT: SAVE TEACHER DATA
    if (role === "teacher") {

      const teacherData = {
        name: userData.name,
        email: userData.email
      };

      localStorage.setItem("teacher", JSON.stringify(teacherData));

      navigate("/teacher", { replace: true });

    } else {

      navigate("/dashboard", { replace: true });

    }
  };

  return (
    <div className="login-wrapper">

      {/* LEFT */}
      <div className="login-left">
        <div className="left-content">
          <img
            src="https://illustrations.popsy.co/blue/student-graduation.svg"
            alt="illustration"
          />
          <h2>ProjectTrack</h2>
          <p>Manage projects, track progress & feedback.</p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="login-right">
        <div className="login-box">

          {/* ROLE */}
          <div className="login-tabs">
            <button
              className={role === "student" ? "active-tab" : ""}
              onClick={() => setRole("student")}
            >
              🎓 Student
            </button>

            <button
              className={role === "teacher" ? "active-tab" : ""}
              onClick={() => setRole("teacher")}
            >
              🛡 Teacher
            </button>
          </div>

          {/* EMAIL */}
          <div className="login-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div className="login-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* CAPTCHA */}
          <div className="login-group">
            <label>Security Check</label>

            <div className="captcha-row">
              <div className="captcha-question">
                {captcha.num1} × {captcha.num2} = ?
              </div>

              <button
                onClick={generateCaptcha}
                type="button"
              >
                ⟳
              </button>
            </div>

            <input
              placeholder="Answer"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          </div>

          {/* BUTTON */}
          <button onClick={handleLogin} className="login-button">
            {role === "student"
              ? "Login as Student"
              : "Login as Teacher"}
          </button>

        </div>
      </div>

    </div>
  );
}

export default Login;