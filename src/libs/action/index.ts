"use server";

import { revalidatePath } from "next/cache";
import { deleteEvent } from "../apis";

export async function deleteEventAction(
  id: string,
  originalPath: string,
  token: string,
) {
  const response = await deleteEvent(id, token);
  revalidatePath(originalPath);
  return response;
}
