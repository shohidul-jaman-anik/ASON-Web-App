"use client";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Layout from "@/components/Layout";
import Chat from "@/components/Chat";
import { useSelector } from "react-redux";
import { RootReducerType } from "@/hooks/store";

const SingleChatPage = () => {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.id as string;
  const model = params.model as string;
  // const currChat = useSelector((e: RootReducerType) => e?.ui.currChat);

  // useEffect(() => {
  //   if (currChat && currChat !== model) {
  //     router.replace(`/chat/${currChat}/${sessionId}`);
  //   }
  // }, [currChat, sessionId, router, model]);

  return (
    <Layout>
      <Chat
        sessionId={sessionId}
        newChat={false}
        model={model}
        // model={currChat}
      />
    </Layout>
  );
};

export default SingleChatPage;