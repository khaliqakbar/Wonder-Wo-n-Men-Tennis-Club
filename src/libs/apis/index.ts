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
