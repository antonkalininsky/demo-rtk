import { InputForm, InputFormVariants } from "@/features/InputForm";
import { RouterNames } from "@/shared/router";
import { Button, PostItem } from "@/shared/ui";
import { useNavigate } from "react-router";

const info = {
  id: "3353",
  date: "17:15 27/08/2025",
  text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam nam ex accusamus, perferendis architecto animi omnis itaque corrupti non inventore mollitia molestiae atque quis facilis explicabo asperiores unde ad minima?",
};

export const DiscussionPage = () => {
  const navigate = useNavigate();
  return (
    <div className="p-16 flex flex-col gap-y-4">
      <h1 className="text-gray-100 font-bold text-4xl uppercase text-center mb-8">
        Discussion #3343
      </h1>
      <Button onClick={() => navigate(RouterNames.HOME)}>
        Back to the list of discussions
      </Button>
      <div className="flex flex-col gap-y-4">
        <PostItem {...info} />
        <PostItem {...info} />
        <PostItem {...info} />
        <PostItem {...info} />
      </div>
      <InputForm
        onSubmit={(value) => console.log(value)}
        variant={InputFormVariants.POST}
      />
    </div>
  );
};
