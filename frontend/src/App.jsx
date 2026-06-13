import { useEffect, useState } from "react";
import { userManager } from "./auth";

function App() {
  const [user, setUser] = useState(null);
  const [response, setResponse] = useState(null);

  useEffect(() => {
    async function loadUser() {
      if (window.location.search.includes("code=")) {
        await userManager.signinRedirectCallback();
        window.history.replaceState({}, "", "/");
      }

      const currentUser = await userManager.getUser();

      if (currentUser) {
        setUser(currentUser);
      }
    }

    loadUser();
  }, []);

  const login = async () => {
    await userManager.signinRedirect();
  };

  const callHello = async () => {
    const currentUser = await userManager.getUser();

    const res = await fetch("http://localhost:3000/hello", {
      headers: {
        Authorization: `Bearer ${currentUser.access_token}`,
      },
    });

    const data = await res.json();

    setResponse(data);
  };

  return (
    <>
      <h1>Authentik OAuth2 Demo</h1>

      {!user ? (
        <button onClick={login}>
          Login
        </button>
      ) : (
        <>
          <p>
            User: {user.profile.preferred_username}
          </p>

          <button onClick={callHello}>
            GET /hello
          </button>
        </>
      )}

      <pre>
        {response && JSON.stringify(response, null, 2)}
      </pre>
    </>
  );
}

export default App;