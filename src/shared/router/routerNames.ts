export const RouterNames = {
  HOME: "/",
  DISCUSSION: "/discussion/:id",
} as const;

export type TRouterNames = (typeof RouterNames)[keyof typeof RouterNames];
