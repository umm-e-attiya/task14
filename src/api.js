// api.js
export const loginUser = async (email, password) => {
  return new Promise((resolve, reject) => {
    if (/[a-zA-Z]/.test(password)) {
      reject(new Error("Invalid credentials"));
    } else {
      const token = btoa(JSON.stringify({
        email,
        name: "Attiya",
        exp: Date.now() + 3600000
      }));
      resolve({ token });
    }
  });
};
