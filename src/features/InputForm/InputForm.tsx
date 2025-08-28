import { Button } from "@/shared/ui";
import { useState } from "react";
import { InputFormVariants, type TInputFormVariants } from ".";

type TProps = {
  onSubmit: (text: string) => void;
  variant: TInputFormVariants;
};

export const InputForm = ({ onSubmit, variant }: TProps) => {
  const inputText = {
    [InputFormVariants.POST]: {
      header: "Post comment",
      button: "Post",
    },
    [InputFormVariants.CREATE]: {
      header: "Create discussion",
      button: "Create",
    },
  };
  const [text, setText] = useState("");
  return (
    <div className="p-8 bg-gray-700 text-white flex flex-col gap-y-2">
      <div className="text-gray-400 font-bold">{inputText[variant].header}</div>
      <textarea
        rows={3}
        className="bg-gray-400 text-gray-900 focus:outline-0 p-2"
        onChange={(event) => setText(event.target.value)}
        placeholder="start typing here"
      />
      <div className="w-full flex justify-end">
        <Button
          className="w-fit"
          onClick={() => {
            onSubmit(text);
            setText("");
          }}
        >
          {inputText[variant].button}
        </Button>
      </div>
    </div>
  );
};
