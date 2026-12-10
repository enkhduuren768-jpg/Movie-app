export { cn } from "cn"




export const HALLS = ["A", "B", "C", "D"] as const;

export function getHall(movieId: number) {
  return HALLS[movieId % HALLS.length];
}