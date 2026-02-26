import { useState } from "react";



// Props types 

type LoginFormProps = {

  onLogin: () => void;

};



type DashboardProps = {

  onLogout: () => void;

};



// Login Form Component 

function LoginForm({ onLogin }: LoginFormProps) {

  return (

    <div style={boxStyle}>

      <h2>Login</h2>

      <input type="text" placeholder="Username" style={inputStyle} />

      <input type="password" placeholder="Password" style={inputStyle} />

      <button onClick={onLogin} style={buttonStyle}>

        Sign In

      </button>

    </div>

  );

}



// Loading Screen Component 

function Loading() {

  return (

    <div style={boxStyle}>

      <h2>Loading...</h2>

      <p>Please wait while we log you in.</p>

    </div>

  );

}
// Dashboard Component 

function Dashboard({ onLogout }: DashboardProps) {

  return (

    <div style={boxStyle}>

      <h2>Welcome to Dashboard</h2>

      <p>You are successfully logged in.</p>

      <button onClick={onLogout} style={buttonStyle}>

        Logout

      </button>

    </div>

  );

}



// Main App Component 

export default function App() {

  const [status, setStatus] = useState<

    "loggedOut" | "loading" | "loggedIn"

  >("loggedOut");



  const handleLogin = () => {

    setStatus("loading");



    // Simulate API call delay 

    setTimeout(() => {

      setStatus("loggedIn");

    }, 2000);

  };



  const handleLogout = () => {

    setStatus("loggedOut");

  };



  return (

    <div style={appStyle}>

      <h1>React Conditional Rendering Demo</h1>



      {status === "loggedOut" && <LoginForm onLogin={handleLogin} />}

      {status === "loading" && <Loading />}

      {status === "loggedIn" && <Dashboard onLogout={handleLogout} />}

    </div>

  );

}



// Inline styles 

const appStyle = {

  textAlign: "center" as const,

  marginTop: "50px",


  fontFamily: "Arial",

};



const boxStyle = {

  border: "1px solid #ccc",

  padding: "20px",

  width: "300px",

  margin: "20px auto",

  borderRadius: "8px",

};



const inputStyle = {

  display: "block",

  width: "100%",

  padding: "8px",

  marginBottom: "10px",

};



const buttonStyle = {

  padding: "10px 20px",

  cursor: "pointer",

};