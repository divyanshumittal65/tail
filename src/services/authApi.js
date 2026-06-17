export async function signupUser(data) {
  const response = await fetch(
    "/api/auth/signup",
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const result =
    await response.json();

  if (!response.ok) {
    throw new Error(
      result.message
    );
  }

  return result;
}

export async function loginUser(data) {
  const response = await fetch(
    "/api/auth/login",
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const result =
    await response.json();

  if (!response.ok) {
    throw new Error(
      result.message
    );
  }

  return result;
}

export function logoutUser() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function getToken() {
  if (typeof window === "undefined")
    return null;

  return localStorage.getItem(
    "token"
  );
}

export function getCurrentUser() {
  if (typeof window === "undefined")
    return null;

  const user =
    localStorage.getItem(
      "user"
    );

  return user
    ? JSON.parse(user)
    : null;
}

export function isAuthenticated() {
  return !!getToken();
}