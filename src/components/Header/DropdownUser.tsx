import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import ClickOutside from "@/components/ClickOutside";
import { SignOut } from "../Layouts/DefaultLayout";
import { AuthUser, UserProfile } from "@/hooks/useAuth";

interface Props {
  signOut?: SignOut;
  user?: AuthUser | null;
  profile?: UserProfile;
}

const DropdownUser = ({ signOut, user, profile }: Props) => {
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const displayName = useMemo(() => {
    if (profile?.name && profile?.last_name) {
      return `${profile.name} ${profile.last_name}`;
    }
    if (profile?.name) {
      return profile.name;
    }
    return user?.email ?? "User";
  }, [profile?.name, profile?.last_name, user?.email]);

  const emailAddress = profile?.email ?? user?.email ?? "";

  const initials = useMemo(() => {
    const [first = "", second = ""] = displayName.split(" ");
    const firstInitial = first.charAt(0)?.toUpperCase();
    const secondInitial = second.charAt(0)?.toUpperCase();
    if (firstInitial && secondInitial) {
      return `${firstInitial}${secondInitial}`;
    }
    return firstInitial ?? secondInitial ?? "U";
  }, [displayName]);

  const handleToggle = () => {
    setDropdownOpen((open) => !open);
  };

  const handleSignOut = () => {
    if (isLoggingOut) {
      return;
    }
    setIsLoggingOut(true);
    setDropdownOpen(false);
    router.replace("/auth/signin");

    if (!signOut) {
      setIsLoggingOut(false);
      return;
    }

    Promise.resolve(signOut())
      .catch((error) => {
        // eslint-disable-next-line no-console
        console.error("Error signing out:", error);
      })
      .finally(() => {
        setIsLoggingOut(false);
      });
  };

  return (
    <ClickOutside onClick={() => setDropdownOpen(false)} className="relative">
      <button onClick={handleToggle} className="flex items-center gap-4">
        <span className="hidden text-right lg:block">
          <span className="block text-sm font-medium text-black dark:text-white">{displayName}</span>
          <span className="block text-xs">{emailAddress}</span>
        </span>

        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
          <span className="text-lg font-semibold text-gray-600">{initials}</span>
        </span>

        <svg
          className="hidden fill-current sm:block"
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0.410765 0.910734C0.736202 0.585297 1.26384 0.585297 1.58928 0.910734L6.00002 5.32148L10.4108 0.910734C10.7362 0.585297 11.2638 0.585297 11.5893 0.910734C11.9147 1.23617 11.9147 1.76381 11.5893 2.08924L6.58928 7.08924C6.26384 7.41468 5.7362 7.41468 5.41077 7.08924L0.410765 2.08924C0.0853277 1.76381 0.0853277 1.23617 0.410765 0.910734Z"
            fill=""
          />
        </svg>
      </button>

      {dropdownOpen && (
        <div className="absolute right-0 mt-4 flex w-62.5 flex-col rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
          <ul className="flex flex-col gap-5 border-b border-stroke px-6 py-7.5 dark:border-strokedark">
            <li>
              <Link
                href="/account"
                className="flex items-center gap-3.5 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base"
                onClick={() => setDropdownOpen(false)}
              >
                My Account
              </Link>
            </li>
          </ul>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={isLoggingOut}
            className="flex items-center gap-3.5 px-6 py-4 text-sm font-medium text-danger duration-300 ease-in-out hover:text-primary lg:text-base disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoggingOut ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      )}
    </ClickOutside>
  );
};

export default DropdownUser;
