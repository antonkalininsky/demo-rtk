import type { PropsWithChildren } from "react";

type TProps = {
  id: string;
  date: string;
  text: string;
};

export const PostItem = ({
  id,
  date,
  text,
  children,
}: PropsWithChildren<TProps>) => {
  return (
    <div className="p-8 bg-gray-700 text-white flex flex-col gap-y-2">
      <div className="flex justify-between text-gray-400 font-bold">
        <div>{`#${id}`}</div>
        <div>{date}</div>
      </div>
      <div>{text}</div>
      {children}
    </div>
  );
};
