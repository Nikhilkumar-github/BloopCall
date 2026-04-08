import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { StreamChat } from "stream-chat";
import {
  Chat,
  Channel,
  Window,
  ChannelHeader,
  MessageList,
  MessageInput,
} from "stream-chat-react";

import "stream-chat-react/dist/css/v2/index.css";

import useAuthUser from "../hooks/useAuthUser";
import { getStreamToken } from "../lib/api";
import ChatLoader from "../components/ChatLoader";
import CallButton from "../components/CallButton";
import toast from "react-hot-toast";

const ChatPage = () => {
  const { id: targetUserId } = useParams();

  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);

  const { authUser } = useAuthUser();

  // 🔥 DEBUG KEY
  console.log("STREAM KEY:", import.meta.env.VITE_STREAM_API_KEY);

  // 🔥 GET STREAM TOKEN
  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,
  });

  // 🔥 INIT CHAT
  useEffect(() => {
    let client;

    const initChat = async () => {
      if (!tokenData?.token || !authUser) return;

      try {
        console.log("TOKEN:", tokenData?.token);

        // 🔥 FALLBACK KEY (VERY IMPORTANT)
        const API_KEY =
          import.meta.env.VITE_STREAM_API_KEY || "mvgx5ehb4xm3";

        client = StreamChat.getInstance(API_KEY);

        await client.connectUser(
          {
            id: authUser._id,
            name: authUser.fullName,
            image: authUser.profilePic,
          },
          tokenData.token
        );

        const channelId = [authUser._id, targetUserId]
          .sort()
          .join("-");

        const currChannel = client.channel("messaging", channelId, {
          members: [authUser._id, targetUserId],
        });

        await currChannel.watch();

        setChatClient(client);
        setChannel(currChannel);
      } catch (error) {
        console.error("❌ FULL CHAT ERROR:", error);
        toast.error("Chat failed (API key/token issue)");
      } finally {
        setLoading(false);
      }
    };

    initChat();

    return () => {
      if (client) client.disconnectUser();
    };
  }, [tokenData, authUser, targetUserId]);

  // 🔥 VIDEO CALL
  const handleVideoCall = async () => {
    if (!channel) return;

    const callUrl = `${window.location.origin}/call/${channel.id}`;

    try {
      await channel.sendMessage({
        text: `📹 I've started a video call. Join here: ${callUrl}`,
      });

      toast.success("Video call link sent successfully!");
    } catch (error) {
      toast.error("Failed to send video call link");
    }
  };

  // 🔥 LOADER FIX
  if (loading || !chatClient || !channel) {
  return (
    <div className="flex items-center justify-center h-full">
      <ChatLoader />
    </div>
  );
}

  // 🔥 UI
  return (
    <div className="h-[93vh]">
      <Chat client={chatClient}>
        <Channel channel={channel}>
          <div className="relative h-full">

            <CallButton handleVideoCall={handleVideoCall} />

            <Window>
              <ChannelHeader />
              <MessageList />
              <MessageInput focus />
            </Window>

          </div>
        </Channel>
      </Chat>
    </div>
  );
};

export default ChatPage;