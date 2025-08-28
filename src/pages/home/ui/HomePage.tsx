import { InputForm, InputFormVariants } from "@/features/InputForm";
import { RouterNames } from "@/shared/router";
import { Button, PostItem } from "@/shared/ui";
import { useState } from "react";
import { useNavigate } from "react-router";

const info = {
  id: "3353",
  date: "17:15 27/08/2025",
  text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam nam ex accusamus, perferendis architecto animi omnis itaque corrupti non inventore mollitia molestiae atque quis facilis explicabo asperiores unde ad minima?",
};

export const HomePage = () => {
  const navigate = useNavigate();
  const [openCreate, setOpenCreate] = useState(false);
  return (
    <div className="p-16 flex flex-col gap-y-4">
      <h1 className="text-gray-100 font-bold text-4xl uppercase text-center mb-8">
        Discussions
      </h1>
      <div className="w-full flex justify-end">
        <Button onClick={() => setOpenCreate((pr) => !pr)} className="w-fit">
          {openCreate ? "Close form" : "Create new discussion"}
        </Button>
      </div>
      {openCreate && (
        <InputForm
          onSubmit={(value) => console.log(value)}
          variant={InputFormVariants.CREATE}
        />
      )}
      <div className="flex flex-col gap-y-4">
        <PostItem {...info}>
          <div className="w-full flex justify-end">
            <Button
              onClick={() => navigate(RouterNames.DISCUSSION)}
              className="w-fit"
            >
              In discussion
            </Button>
          </div>
        </PostItem>
        <PostItem {...info}>
          <div className="w-full flex justify-end">
            <Button
              onClick={() => navigate(RouterNames.DISCUSSION)}
              className="w-fit"
            >
              In discussion
            </Button>
          </div>
        </PostItem>
      </div>
    </div>
  );
};
