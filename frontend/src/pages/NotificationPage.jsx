import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { UserCheckIcon } from "lucide-react";
import toast from "react-hot-toast";

import {
  getFriendRequests,
  acceptFriendRequest,
} from "../lib/api";

const NotificationsPage = () => {
  const queryClient = useQueryClient();

  const { data: friendRequests, isLoading } = useQuery({
    queryKey: ["friendRequests"],
    queryFn: getFriendRequests,
  });

  const { mutate: acceptRequestMutation, isPending } = useMutation({
    mutationFn: acceptFriendRequest,

    onSuccess: () => {
      toast.success("Request accepted");
      queryClient.invalidateQueries({ queryKey: ["friendRequests"] });
      queryClient.invalidateQueries({ queryKey: ["friends"] });
    },

    onError: (error) => {
      console.log("ERROR:", error);
      toast.error(
        error?.response?.data?.message || "Failed to accept request"
      );
    },
  });

  const incomingRequests = friendRequests?.incomingReqs ?? [];
  const acceptedRequests = friendRequests?.acceptedReqs ?? [];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-4xl space-y-8">

        <h1 className="text-2xl sm:text-3xl font-bold mb-6">
          Notifications
        </h1>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : (
          <>
            {/* 🔥 INCOMING REQUESTS */}
            {incomingRequests.length > 0 && (
              <section className="space-y-4">

                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <UserCheckIcon className="h-5 w-5 text-primary" />
                  Friend Requests
                  <span className="badge badge-primary ml-2">
                    {incomingRequests.length}
                  </span>
                </h2>

                <ul className="space-y-2">
                  {incomingRequests.map((request) => (
                    <li
                      key={request._id}
                      className="card bg-base-200 shadow-md"
                    >
                      <div className="card-body">
                        <div className="flex items-center justify-between">

                          <div className="flex items-center gap-3">
                            <div className="avatar">
                              <div className="w-12 rounded-full">
                                <img
                                  src={request.sender?.profilePic}
                                  alt={request.sender?.fullName}
                                />
                              </div>
                            </div>

                            <div>
                              <h3 className="font-semibold">
                                {request.sender?.fullName}
                              </h3>

                              <div className="flex gap-2 mt-1 flex-wrap">
                                <span className="badge badge-secondary badge-sm">
                                  Native: {request.sender?.nativeLanguage}
                                </span>

                                <span className="badge badge-outline badge-sm">
                                  Learning: {request.sender?.learningLanguage}
                                </span>
                              </div>
                            </div>
                          </div>

                          <button
                            className="btn btn-primary btn-sm"
                            disabled={isPending}
                           onClick={() => {
                            console.log("REQUEST FULL:", request);
                            console.log("REQUEST ID:", request._id);

                            acceptRequestMutation(request._id);
                          }}
                          >
                            Accept
                          </button>

                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 🔥 NEW CONNECTIONS (ADDED ✅) */}
            {acceptedRequests.length > 0 && (
              <section className="space-y-4">

                <h2 className="text-xl font-semibold flex items-center gap-2">
                  🤝 New Connections
                </h2>

                <div className="space-y-2">
                  {acceptedRequests.map((notification) => (
                    <div
                      key={notification._id}
                      className="card bg-base-200 shadow-sm"
                    >
                      <div className="card-body p-4">

                        <div className="flex items-center gap-3">

                          <div className="avatar">
                            <div className="w-10 rounded-full">
                              <img
                                src={notification.recipient?.profilePic}
                                alt={notification.recipient?.fullName}
                              />
                            </div>
                          </div>

                          <div>
                            <h3 className="font-semibold">
                              {notification.recipient?.fullName}
                            </h3>

                            <p className="text-sm text-gray-400">
                              accepted your friend request
                            </p>
                          </div>

                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 🔥 EMPTY STATE */}
            {incomingRequests.length === 0 && acceptedRequests.length === 0 && (
              <div className="text-center text-gray-400">
                No notifications
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;