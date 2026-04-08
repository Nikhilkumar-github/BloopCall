import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import {
  getUserFriends,
  getRecommendedUsers,
  getOutgoingFriendReqs,
  sendFriendRequest,
} from "../lib/api";

import FriendCard from "../components/FriendCard";

const HomePage = () => {
  const queryClient = useQueryClient();
  const [outgoingRequestsIds, setOutgoingRequestsIds] = useState(new Set());

  const { data: friends = [], isLoading: loadingFriends } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  const { data: recommendedUsers = [], isLoading: loadingUsers } = useQuery({
    queryKey: ["recommendedUsers"],
    queryFn: getRecommendedUsers,
  });

  useQuery({
    queryKey: ["outgoingRequests"],
    queryFn: async () => {
      const data = await getOutgoingFriendReqs();
      const ids = new Set(data.map((req) => req.recipient._id));
      setOutgoingRequestsIds(ids);
      return data;
    },
  });

  const { mutate: sendRequest, isPending } = useMutation({
    mutationFn: sendFriendRequest,
    onSuccess: () => {
      toast.success("Friend request sent");
      queryClient.invalidateQueries({ queryKey: ["recommendedUsers"] });
      queryClient.invalidateQueries({ queryKey: ["outgoingRequests"] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Error sending request");
    },
  });

  return (
    <div className="p-6 space-y-8">

      {/* ===== HEADER ===== */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Your Friends</h1>

        <Link to="/notifications" className="btn btn-outline btn-sm">
          Notifications
        </Link>
      </div>

      {/* ===== FRIENDS ===== */}
      {loadingFriends ? (
        <div className="flex justify-center py-10">
          <span className="loading loading-spinner loading-lg" />
        </div>
      ) : friends.length === 0 ? (
        <p className="text-gray-400">No friends yet</p>
      ) : (
        <div className="flex flex-col gap-4 max-w-md">
          {friends.map((friend) => (
            <FriendCard key={friend._id} friend={friend} />
          ))}
        </div>
      )}

      {/* ===== NEW USERS TITLE ===== */}
      <div>
        <h2 className="text-2xl font-bold mt-6">
          Meet New Learners
        </h2>

        <p className="text-gray-400 mb-4">
          Discover perfect language exchange partners
        </p>
      </div>

      {/* ===== RECOMMENDED USERS ===== */}
      {loadingUsers ? (
        <div className="flex justify-center py-10">
          <span className="loading loading-spinner loading-lg" />
        </div>
      ) : recommendedUsers.length === 0 ? (
        <p>Check back later for new language partners!</p>
      ) : (
        <div className="flex flex-col gap-6 max-w-md">

          {recommendedUsers.map((user) => {
            const hasRequestBeenSent = outgoingRequestsIds.has(user._id);

            return (
              <div
                key={user._id}
                className="card bg-base-200 shadow-md hover:shadow-xl transition"
              >
                <div className="card-body space-y-4">

                  {/* PROFILE */}
                  <div className="flex items-center gap-3">

                    <div className="avatar">
                      <div className="w-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                        <img
                          src={`https://api.dicebear.com/7.x/adventurer/png?seed=${user.fullName}`}
                          alt={user.fullName}
                        />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg">
                        {user.fullName}
                      </h3>
                      <p className="text-xs opacity-70">
                        {user.location || "Unknown"}
                      </p>
                    </div>

                  </div>

                  {/* LANGUAGES */}
                  <div className="flex flex-wrap gap-2">
                    <span className="badge badge-secondary">
                      Native: {user.nativeLanguage}
                    </span>

                    <span className="badge badge-outline">
                      Learning: {user.learningLanguage}
                    </span>
                  </div>

                  {/* BUTTON */}
                  <button
                    onClick={() => sendRequest(user._id)}
                    disabled={hasRequestBeenSent || isPending}
                    className="btn btn-success w-full"
                  >
                    {hasRequestBeenSent
                      ? "Request Sent"
                      : isPending
                      ? "Sending..."
                      : "Send Friend Request"}
                  </button>

                </div>
              </div>
            );
          })}

        </div>
      )}

    </div>
  );
};

export default HomePage;