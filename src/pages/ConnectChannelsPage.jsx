import { useNavigate } from "react-router-dom";
import { useState } from "react";

import instagram from "../assets/instagram.png";
import facebook from "../assets/facebook.png";
import whatsapp from "../assets/whatsapp.png";

export default function ConnectChannelsPage() {
  const navigate = useNavigate();

  const [channels, setChannels] = useState([
    { id: 1, name: "Instagram", connected: true, icon: instagram },
    { id: 2, name: "Facebook", connected: false, icon: facebook },
    { id: 3, name: "WhatsApp", connected: false, comingSoon: true, icon: whatsapp },
  ]);

  const toggleConnection = (id) => {
    setChannels((prev) =>
      prev.map((c) =>
        c.id === id && !c.comingSoon
          ? { ...c, connected: !c.connected }
          : c
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 font-sans">
      <h1 className="text-3xl font-[700] text-[#1A1A1A] mb-2">
        Connect your channels
      </h1>

      <p className="text-sm font-[400] text-[#4A4A4A] text-center max-w-md mb-8">
        Connect your business accounts to start receiving messages in ReplyMint.
      </p>

      <div className="bg-white rounded-xl shadow-md w-full max-w-md">
        <div className="px-6">
          {channels.map((channel) => (
            <div key={channel.id} className="flex items-center py-4">

              {/* LEFT */}
              <div className="flex items-center">
                <img
                  src={channel.icon}
                  alt={channel.name}
                  className="w-6 h-6 object-contain"
                />

                {/* 🔒 FORCED GAP */}
                <div style={{ marginLeft: "16px" }}>
                  <p className="font-[500] text-[#1A1A1A] leading-tight">
                    {channel.name}
                  </p>
                  <p className="text-sm font-[400] text-[#6B7280]">
                    {channel.comingSoon
                      ? "Coming soon"
                      : channel.connected
                      ? "Connected"
                      : "Not connected"}
                  </p>
                </div>
              </div>

              {/* RIGHT */}
              <div className="ml-auto">
                {channel.comingSoon ? (
                  <button
                    disabled
                    className="px-4 py-2 text-sm rounded-md bg-gray-100 text-[#6B7280] mr-6 font-[500]"
                  >
                    Coming soon
                  </button>
                ) : (
                  <button
                    onClick={() => toggleConnection(channel.id)}
                    className="px-4 py-2 text-sm rounded-md mr-6 font-[600]"
                    style={{
                      backgroundColor: "#007BFF",
                      color: "#FFFFFF",   // 🔒 FORCED WHITE TEXT
                    }}
                  >
                    {channel.connected ? "Disconnect" : "Connect"}
                  </button>
                )}
              </div>
            </div>
          ))}

          <p className="mt-4 text-sm font-[600] text-center text-[#007BFF] cursor-pointer">
            + Connect new channel
          </p>

          <button
            onClick={() => navigate("/welcome")}
            className="w-full mt-6 py-3 rounded-lg font-[600]"
            style={{
              backgroundColor: "#007BFF",
              color: "#FFFFFF", // 🔒 FORCED WHITE
            }}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
