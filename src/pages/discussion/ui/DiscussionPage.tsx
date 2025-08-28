import type { RootState } from "@/app/store";
import { addAnswer } from "@/entities/discussions";
import { InputForm, InputFormVariants } from "@/features/InputForm";
import { RouterNames } from "@/shared/router";
import { Button, PostItem } from "@/shared/ui";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";

export const DiscussionPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const list = useSelector((state: RootState) => state.discussions.list);
  const dispatch = useDispatch();
  const currentDiscussion = list.find((item) => item.id === id);
  if (!currentDiscussion || !id) {
    navigate(RouterNames.HOME);
    return;
  }
  return (
    <div className="p-16 flex flex-col gap-y-4">
      <h1 className="text-gray-100 font-bold text-4xl uppercase text-center mb-8">
        Discussion #{id}
      </h1>
      <Button onClick={() => navigate(RouterNames.HOME)}>
        Back to the list of discussions
      </Button>
      <div className="flex flex-col gap-y-4">
        <PostItem {...currentDiscussion} />
        {currentDiscussion.answers.map((item) => (
          <PostItem key={item.id} {...item} />
        ))}
      </div>
      <InputForm
        onSubmit={(value) => {
          dispatch(addAnswer({ discussionId: id, text: value }));
        }}
        variant={InputFormVariants.POST}
      />
    </div>
  );
};
