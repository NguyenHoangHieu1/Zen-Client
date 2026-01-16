"use client";
import React from "react";
import { FriendGeneral } from "./FriendGeneral";
import { UserId, ztUserMinimalData } from "@/Types/User";
import { Button } from "../ui/button";
import { filterReducerType } from "./NotInterestedFriends";
import UseNotInterestedMutation from "@/apis/Friend/UseNotInterestedMutation";
import useAddFriendMutation from "@/apis/Friend/useAddFriendMutation";
import { useToast } from "../ui/use-toast";
import { ToastAction } from "../ui/toast";
import { checkUsersType } from "@/utils/CheckUsersType";

type props = {
  user: ztUserMinimalData;
  removeUserNotInterested: (userId: UserId) => void;
  filterState: filterReducerType;
};

export const FriendWrapper = (props: props) => {
  const { toast } = useToast();
  const notInterestedMutation = UseNotInterestedMutation();
  const addFriendMutation = useAddFriendMutation();
  const [alreadySentTheRequest, setAlreadySentTheRequest] =
    React.useState(false);
  const usersTypeResult = checkUsersType(props.filterState);

  function notInterested(userId: UserId) {
    notInterestedMutation.mutate(userId);
  }

  function addFriend(userId: UserId) {
    addFriendMutation.mutate(userId);
  }

  React.useEffect(() => {
    if (notInterestedMutation.data) {
      // notInterestedMutation.data contains { userId, removed }
      const data = notInterestedMutation.data as any;
      if (data.userId) {
        props.removeUserNotInterested(data.userId);
        if (data.removed) {
          toast({
            title: "This user will not be recommended anymore!",
            description: "",
            action: <ToastAction altText="Okay">Okay</ToastAction>,
          });
        } else {
          toast({
            title: "This user will be recommended again in the future!",
            description: "",
            action: <ToastAction altText="Okay">Okay</ToastAction>,
          });
        }
      }
    }
  }, [notInterestedMutation.data, props, toast]);

  React.useEffect(() => {
    if (addFriendMutation.data) {
      setAlreadySentTheRequest(addFriendMutation.data.hasSent);
    }
  }, [addFriendMutation.data]);

  const addons = () => (
    <>
      <Button
        disabled={
          notInterestedMutation.isLoading || addFriendMutation.isLoading
        }
        onClick={() => notInterested(props.user._id)}
        variant={"ghost"}
      >
        {usersTypeResult === "not-interested" ? "Remove NI" : "Not interested"}
      </Button>
      <Button
        disabled={
          notInterestedMutation.isLoading || addFriendMutation.isLoading
        }
        onClick={() => addFriend(props.user._id)}
        variant={"default"}
      >
        {alreadySentTheRequest ? "Remove request" : "Add Friend"}
      </Button>
    </>
  );

  return (
    <FriendGeneral user={props.user} addons={addons} onSetUsers={() => {}} />
  );
};
