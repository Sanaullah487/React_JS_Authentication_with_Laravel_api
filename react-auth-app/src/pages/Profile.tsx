import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { profile } from "../services/authService";
export const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  console.log(user);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState("");
  const [confirmed_password, setConfirmed_password] = useState("");
  const [errors, setErrors] = useState([]);
  const navigate = useNavigate();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    profile(
      {
        name,
        email,
        password,
        confirmed_password,
      },
      user.token
    )
      .then((res) => {
        console.log("Success:", res.data);
        setErrors([]); // clear errors
        localStorage.setItem(
          "user",
          JSON.stringify({
            ...user,
            name: res.data.name,
            email: res.data.email,
          })
        );
        navigate("/dashboard");
      })
      .catch((err) => {
        if (err.response && err.response.data && err.response.data.errors) {
          setErrors(err.response.data.errors); // Laravel already returns array
        }
      });
  };
  return (
    <>
      <div className="flex h-screen bg-gray-100">
        <aside className="w-64 bg-white shadow-md p-5">
          <h1 className="text-xl font-bold mb-6 ">My App</h1>
          <nav className="flex flex-col space-y-3">
            <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">
              Dashboard
            </Link>

            <Link to="/profile" className="text-gray-700 hover:text-blue-600">
              Profile
            </Link>
          </nav>
        </aside>
        <div className="flex-1 flex flex-col">
          <header className="bg-white shadow px-6 py-4">
            <h1 className="text-2xl font-semibold text-gray-800 ">Profile</h1>
          </header>
          <main className="flex-1 p-6">
            <form
              onSubmit={submit}
              className="space-y-6 mt-4 max-w-md mx-auto border border-gray-300 rounded-lg p-3"
            >
              <h1 className="font-bold text-2xl">Profile</h1>
              {errors.length > 0 && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400">
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    {errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="grid gap-2">
                <label className="text-sm leading-none font-medium select-none peer-disabled:cursor-e-resize">
                  Name:
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-black"
                  placeholder="Enter your name"
                />
              </div>

              <div className="grid gap-2">
                <label className="text-sm leading-none font-medium select-none peer-disabled:cursor-e-resize">
                  Email:
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-black"
                  placeholder="Enter your Email"
                />
              </div>

              <div className="grid gap-2">
                <label className="text-sm leading-none font-medium select-none peer-disabled:cursor-e-resize">
                  Password:
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-black"
                  placeholder="Enter your Password"
                />
              </div>

              <div className="grid gap-2">
                <label className="text-sm leading-none font-medium select-none peer-disabled:cursor-e-resize">
                  Confirm Password:
                </label>
                <input
                  type="password"
                  id="confirm-password"
                  value={confirmed_password}
                  onChange={(e) => setConfirmed_password(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-black"
                  placeholder="Enter your confirm Password"
                />
              </div>

              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4"
              >
                Submit
              </button>
            </form>{" "}
          </main>
        </div>
      </div>
    </>
  );
};
