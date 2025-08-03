"use client";
import { logoutUserFromBackend } from "@/utils/apis/auth";
import { useAuthStore } from "@/utils/authStore";
import { cn } from "@/utils/helper";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { FaBars } from "react-icons/fa";

export default function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, logout } = useAuthStore();
  const router = useRouter();
  const pathName = usePathname();

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  const logoutUser = async () => {
    try {
      toggleSidebar();
      await logoutUserFromBackend();
      logout();
      router.push("/");
    } catch (error) {
      console.log("error ", error);
      toast.error("Logout failed");
    }
  };

  const routes = [
    { name: "Builder", path: "/build" },
    { name: "Resumes", path: "/resumes", auth: true },
    { name: "Tips", path: "/tips", auth: false },
  ];

  const visibleRoutes = routes.filter(
    (route) =>
      route.auth === undefined ||
      (route.auth === true && isAuthenticated) ||
      (route.auth === false && !isAuthenticated)
  );

  const renderNavLink = (route: {
    name: string;
    path: string;
    onClick?: () => void;
  }) => (
    <Link
      key={route.path}
      href={route.path}
      className={cn(
        "hover:text-primary-light transition",
        route.path === pathName && "text-primary"
      )}
    >
      {route.name}
    </Link>
  );

  return (
    <header className="bg-white shadow-sm">
      <div className="sm:max-w-11/12 lg:max-w-6xl xl:max-w-7xl 2xl:max-w-8xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl md:text-xl font-medium text-primary">
          Resume.io
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden sm:flex space-x-6 text-base">
          {visibleRoutes.map((route) => renderNavLink(route))}
        </nav>

        {!isAuthenticated ? (
          <button
            onClick={() => router.push("/login")}
            className="hidden sm:flex border-primary-light border-2 text-sm hover:border-primary px-6 py-1 rounded-full"
          >
            Sign In
          </button>
        ) : (
          <button
            onClick={logoutUser}
            className="hidden sm:flex border-primary-light border-2 text-sm hover:border-primary px-6 py-1 rounded-full"
          >
            Sign Out
          </button>
        )}

        {/* Mobile Menu Icon */}
        <button
          className="sm:hidden text-xl text-primary"
          onClick={toggleSidebar}
        >
          <FaBars />
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={cn(
          "fixed top-0 left-0 h-full w-1/3 bg-white/80 shadow-lg z-50 transform transition-transform duration-300 ease-in-out sm:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <nav className="flex flex-col px-4 py-4 space-y-4 text-base h-full justify-center">
          {visibleRoutes.map(renderNavLink)}
          {isAuthenticated ? (
            <button
              onClick={logoutUser}
              className="border rounded-2xl py-1 px-0 text-sm"
            >
              Sign Out
            </button>
          ) : (
            <button
              onClick={() => {
                router.push("/login");
                toggleSidebar();
              }}
              className="border rounded-2xl py-1 px-0 text-sm"
            >
              Sign In
            </button>
          )}
        </nav>
      </div>

      {/* Backdrop */}
      {sidebarOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 bg-opacity-30 z-40 sm:hidden"
        />
      )}
    </header>
  );
}
