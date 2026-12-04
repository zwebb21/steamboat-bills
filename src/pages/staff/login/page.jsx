import { useState } from "react"; //importing use state into  the page.jsx file to manage the state of the form inputs and messages

export default function StaffLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); //automatically set the default value of isSubmitting to false

  async function handleSubmit(event) {
    event.preventDefault();

    if (email.trim() === "") {
      setMessage("Enter your email address.");
      return;
    }

    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/staff/test");

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = await response.json();
      setMessage(data.message);
    } catch {
      setMessage("Could not connect to the backend.");
    } finally {
      setIsSubmitting(false);
    }
  }

  //rendering the ui using return .
  return (
    <main className="staff-login-page">
      <h1>Staff Login</h1>

      {/*form starts here  */}
      <form id="staff-form" onSubmit={handleSubmit}>
        <div>
          {/*email label and input  */}
          <label id="email-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            onInvalid={() =>
              setMessage("email must not contain spaces,try again")
            }
          />
        </div>

        <div>
          {" "}
          {/*pwd label and input  */}
          <label id="pwd-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        {/*Form submit btn here  */}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in"}
        </button>
        <p role="status">{message}</p>
      </form>
    </main>
  );
}
