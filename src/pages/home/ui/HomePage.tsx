import type { RootState } from "@/app/store";
import { createDiscussion } from "@/entities/discussions";
import { InputForm, InputFormVariants } from "@/features/InputForm";
import { RouterNames } from "@/shared/router";
import { Button, PostItem } from "@/shared/ui";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";

export const HomePage = () => {
  const list = useSelector((state: RootState) => state.discussions.list);
  const dispatch = useDispatch();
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
          onSubmit={(value) => {
            dispatch(createDiscussion(value));
            setOpenCreate(false);
          }}
          variant={InputFormVariants.CREATE}
        />
      )}
      <div className="flex flex-col gap-y-4">
        {list.length === 0
          ? "there are no discussions yet, create the first one"
          : list.map((item) => (
              <PostItem key={item.id} {...item}>
                <div className="w-full flex justify-end">
                  <Button
                    onClick={() =>
                      navigate(RouterNames.DISCUSSION.replace(":id", item.id))
                    }
                    className="w-fit"
                  >
                    In discussion
                  </Button>
                </div>
              </PostItem>
            ))}
      </div>
    </div>
  );
};
