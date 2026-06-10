import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Login.css";
console.log("LoginScreen rendered");

function LoginScreen() {
  const navigate = useNavigate();
  const loginStr = "viiewer";
  const passStr = "********";

  const [loginText, setLoginText] = useState("");
  const [passText, setPassText] = useState("");
  const [accessText, setAccessText] = useState("");

  useEffect(() => {
    console.log("useEffect started");
    let loginIndex = 0;
    let passIndex = 0;

    const typeLogin = () => {
      if (loginIndex >= loginStr.length) {
        setTimeout(typePassword, 700);
        return;
      }

      setLoginText((prev) => prev + loginStr.charAt(loginIndex));
      loginIndex++;

      setTimeout(typeLogin, 100);
    };

    const typePassword = () => {
      if (passIndex >= passStr.length) {
        setTimeout(() => {
          setAccessText("Access granted...");

          setTimeout(() => {
            navigate("/home");
          }, 1500);
        }, 500);

        return;
      }

      setPassText((prev) => prev + passStr.charAt(passIndex));
      passIndex++;

      setTimeout(typePassword, 100);
    };

    typeLogin();
  }, [navigate]);
  console.log(loginText);

  return (
    <div className="login-screen">
      <div className="login-box">
        <p className="login-line">
          <span className="prompt">user:</span>
          <span className="fake-input">{loginText}</span>
        </p>

        <p className="login-line">
          <span className="prompt">password:</span>
          <span className="fake-input">{passText}</span>
        </p>

        <p className="login-msg">{accessText}</p>
      </div>
    </div>
  );
}
export default LoginScreen;
