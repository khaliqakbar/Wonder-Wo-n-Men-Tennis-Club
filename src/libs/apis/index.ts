import type { TTokenCheckResponse } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API;

export async function checkAccessToken(
  token: string,
): Promise<TTokenCheckResponse> {
  const parsedToken = JSON.parse(token);

  return await fetch(`${API_URL}/check-token`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${parsedToken}`,
    },
  }).then((response) => response.json());
}

export async function getAllEvents() {
  try {
    const res = await fetch(`${API_URL}/events`, {
      cache: "no-store",
    })

    if (!res.ok) {
      throw new Error(`Failed to fetch events: ${res.status}`)
    }

    const data = await res.json()
    return data.data
  } catch (error) {
    console.error("Error fetching events:", error)
    return []
  }
}

export async function getEventById(id: string) {
  try {
    const res = await fetch(`${API_URL}/event/${id}`, {
      cache: "no-store",
    })

    if (!res.ok) {
      throw new Error(`Failed to fetch events: ${res.status}`)
    }

    const data = await res.json()
    return data.data
  } catch (error) {
    console.error("Error fetching events:", error)
    return []
  }
}

export async function createEvent(formData: FormData, token: string) {
  try {
    const parsedToken = JSON.parse(token);
    const res = await fetch(`${API_URL}/event`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${parsedToken}`
      },
      body: formData
    })
    if (!res.ok) {
      throw new Error(`Failed to fetch events: ${res.status}`)
    }
    const data = await res.json()
    console.log(data)
    return data

  } catch (error) {
    console.error("error", error)
  }
}

export async function updateEvent(id: string, formData: FormData, token: string) {
  try {
    const parsedToken = JSON.parse(token);
    const res = await fetch(`${API_URL}/event/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${parsedToken}`
      },
      body: formData
    })

    if (!res.ok) {
      throw new Error(`Failed to update event: ${res.status}`);
    }

    const data = await res.json();
    return data;

  } catch (error) {
    console.error(error)
    throw new Error(`Failed to delete event`)
  }
}

export async function deleteEvent(id: string, token: string) {
  try {
    const parsedToken = JSON.parse(token);
    console.log(parsedToken)
    const res = await fetch(`${API_URL}/event/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${parsedToken}`
      }
    })

    if (!res.ok) {
      throw new Error(`Failed to delete event: ${res.status}`);
    }

    const data = await res.json();
    return data;

  } catch (error) {
    console.error(error)
    throw new Error(`Failed to delete event`)
  }
}

export async function getAllGallery() {
  try {
    const res = await fetch(`${API_URL}/gallery`, {
      cache: "no-store"
    })
    if (!res.ok) {
      throw new Error(`Failed to fetch events: ${res.status}`)
    }

    const data = await res.json()
    return data.data
  } catch (error) {
    console.error("Error fetching events:", error)
    return []
  }
}

