import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({
  children,
  className,
  ...props
}: PropsWithChildren<Props>) => {
  return (
    <button
      className={`bg-gray-600 px-4 py-2 cursor-pointer text-gray-300 hover:text-gray-100 hover:bg-gray-700 active:outline-white active:outline-2 transition-all ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
