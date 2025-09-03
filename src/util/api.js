import { BACKEND_URI } from "./apiDetails";
async function callApi(route, payload, method) {
  try {
    const response = await fetch(`${BACKEND_URI}/api${route}`, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: payload ? JSON.stringify(payload) : null,
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Something went wrong !');
    throw error;
  }
}

export default callApi;
