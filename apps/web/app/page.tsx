'use client';

import { TextInput } from "@repo/ui/text-input";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center", // ✅ Corrected
        color: "white", // ✅ Ensure text is visible
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          gap: "10px", // ✅ Add spacing
        }}
      >
        <TextInput
          placeholder="Room Name"
          onChange={() => {
            alert("hi");
          }}
        />
        <button
          onClick={() => {
            router.push("/chat/123");
          }}
        >
          Join Room
        </button>
      </div>
    </div>
  );
}
