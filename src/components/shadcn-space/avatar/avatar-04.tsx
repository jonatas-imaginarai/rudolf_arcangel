"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const BorderAvatar = () => {
  return (
    <div className="flex items-center justify-center px-4">
      <div className="relative w-fit">
        <Avatar className="ring-offset-background ring-2 ring-sky-600 ring-offset-2 dark:ring-teal-400">
          <AvatarImage
            src="https://images.shadcnspace.com/assets/profiles/user-2.jpg"
            alt="border avatar"
          />
          <AvatarFallback className="text-xs">HR</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
};

export default BorderAvatar;
