export const RouterNames = {
  HOME: "/",
  DISCUSSION: "/discussion",
} as const;

export type TRouterNames = (typeof RouterNames)[keyof typeof RouterNames];
