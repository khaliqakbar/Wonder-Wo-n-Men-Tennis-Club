"use server"

import { revalidatePath } from "next/cache";
import { deleteEvent } from "../apis";

export async function deleteEventAction(id: string, originalPath: string) {
  const response = await deleteEvent(id)
  revalidatePath(originalPath)
  return response
}