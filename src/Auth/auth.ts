export interface User {
  id: number;
  username: string;
}

export function checkIfUserIsAuthenticated(): boolean {
  const userData: any = localStorage.getItem("token");

  if (userData !== null) {
    return true; // Replace with actual authentication check
  } else return false;
  // Implement your authentication logic here
  // For example, check if the user is logged in
}
