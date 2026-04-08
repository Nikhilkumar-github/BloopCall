import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { completeOnboarding } from "../lib/api";
import { toast } from "react-hot-toast";
import { Shuffle } from "lucide-react";

const OnboardingPage = ({ authUser }) => {

  const queryClient = useQueryClient();

  const [formState, setFormState] = useState({
    fullName: authUser?.fullName || "",
    bio: authUser?.bio || "",
    nativeLanguage: authUser?.nativeLanguage || "",
    learningLanguage: authUser?.learningLanguage || "",
    location: authUser?.location || "",
    profilePic: authUser?.profilePic || "",
  });

  const { mutate: onboardingMutation, isPending } = useMutation({
    mutationFn: completeOnboarding,
    onSuccess: () => {
      toast.success("Profile onboarded successfully");
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },

    onError: (error) => {
      toast.error(error.response.data.message );
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onboardingMutation(formState);
  };

  // 🎲 RANDOM AVATAR
  const generateAvatar = () => {
    const randomId = Math.floor(Math.random() * 1000);
    setFormState({
      ...formState,
      profilePic: `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomId}`,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#140c18] p-4">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-[#1c1320] p-8 rounded-2xl shadow-lg space-y-6 text-white"
      >

        {/* TITLE */}
        <h1 className="text-2xl font-bold text-center">
          Complete Your Profile
        </h1>

        {/* PROFILE IMAGE SECTION */}
        <div className="flex flex-col items-center gap-4">

          {/* IMAGE PREVIEW */}
          <div className="size-28 rounded-full bg-base-300 overflow-hidden border border-gray-600">
            {formState.profilePic ? (
              <img
                src={formState.profilePic}
                alt="avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                alt="default"
                className="w-full h-full object-cover opacity-50"
              />
            )}
          </div>

          {/* RANDOM AVATAR BUTTON */}
          <button
            type="button"
            onClick={generateAvatar}
            className="btn bg-cyan-400 text-black hover:bg-cyan-300"
          >
            <Shuffle size={16} className="mr-2" />
            Generate Random Avatar
          </button>

          {/* OPTIONAL: IMAGE URL INPUT */}
          <input
            type="text"
            placeholder="Paste image URL (optional)"
            value={formState.profilePic}
            onChange={(e) =>
              setFormState({ ...formState, profilePic: e.target.value })
            }
            className="input input-bordered w-full bg-[#24182a] border-[#3a2742]"
          />

        </div>

        {/* FULL NAME */}
        <div className="form-control">
          <label className="label">
            <span className="label-text text-gray-300">Full Name</span>
          </label>

          <input
            type="text"
            value={formState.fullName}
            onChange={(e) =>
              setFormState({ ...formState, fullName: e.target.value })
            }
            placeholder="Beth Doe"
            className="input input-bordered w-full bg-[#24182a] border-[#3a2742]"
          />
        </div>

        {/* BIO */}
        <div className="form-control">
          <label className="label">
            <span className="label-text text-gray-300">Bio</span>
          </label>

          <textarea
            value={formState.bio}
            onChange={(e) =>
              setFormState({ ...formState, bio: e.target.value })
            }
            placeholder="Tell others about yourself..."
            className="textarea textarea-bordered w-full bg-[#24182a] border-[#3a2742]"
          />
        </div>

        {/* LANGUAGES */}
        <div className="grid grid-cols-2 gap-4">

          <div className="form-control">
            <label className="label">
              <span className="label-text text-gray-300">Native Language</span>
            </label>

            <select
              value={formState.nativeLanguage}
              onChange={(e) =>
                setFormState({
                  ...formState,
                  nativeLanguage: e.target.value,
                })
              }
              className="select select-bordered w-full bg-[#24182a] border-[#3a2742]"
            >
              <option value="" disabled>Select your native language</option>
              <option>English</option>
              <option>Hindi</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
              <option>Japanese</option>
            </select>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text text-gray-300">Learning Language</span>
            </label>

            <select
              value={formState.learningLanguage}
              onChange={(e) =>
                setFormState({
                  ...formState,
                  learningLanguage: e.target.value,
                })
              }
              className="select select-bordered w-full bg-[#24182a] border-[#3a2742]"
            >
              <option value="" disabled>Select language you're learning</option>
              <option>English</option>
              <option>Hindi</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
              <option>Japanese</option>
            </select>
          </div>

        </div>

        {/* LOCATION */}
        <div className="form-control">
          <label className="label">
            <span className="label-text text-gray-300">Location</span>
          </label>

          <input
            type="text"
            value={formState.location}
            onChange={(e) =>
              setFormState({ ...formState, location: e.target.value })
            }
            placeholder="City, Country"
            className="input input-bordered w-full bg-[#24182a] border-[#3a2742]"
          />
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="btn w-full bg-green-500 hover:bg-green-600 border-none"
          disabled={isPending}
        >
          {isPending ? "Saving..." : "Complete Onboarding"}
        </button>

      </form>

    </div>
  );
};

export default OnboardingPage;