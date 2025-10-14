"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "./Navbar";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { useEffect } from "react";
import axios from "axios";
import Loading from "@/components/Loading";
import Footer from "./Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const Component = ({ children }: { children: React.ReactNode }) => {
  const { setUser, user } = useAuth();
  const fetchUser = async () => {
    const response = await axios.get("/api/auth/verifytoken");
    if (response.data) {
      setUser(response.data.user);
    }
  };
  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <title>
          Admin | Jayawantrao Sawant College of Engineering, Hadapsar, Pune
        </title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Educloud - Empowering Education with Seamless Management Solutions. ERP System for Educational Institutions."
        />
      </head>
      <body className="antialiased">
        {!user ? (
          <Loading />
        ) : (
          <div
            className={`${geistSans.variable} ${geistMono.variable} font-sans max-h-screen overflow-y-auto`}
          >
            <Navbar>
              <div className="h-[calc(100vh-5rem)] overflow-y-auto">
                {children}
                <Footer />
              </div>
            </Navbar>
            <Toaster />
          </div>
        )}
      </body>
    </html>
  );
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <Component>{children}</Component>
    </AuthProvider>
  );
}
