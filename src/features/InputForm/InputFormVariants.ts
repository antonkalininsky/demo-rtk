export const InputFormVariants = {
  POST: "post",
  CREATE: "create",
} as const;

export type TInputFormVariants =
  (typeof InputFormVariants)[keyof typeof InputFormVariants];
