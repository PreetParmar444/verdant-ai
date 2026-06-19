import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Chat from "@/components/ai-agent/Chat";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
export default function AIAgentPage() {

  return (
    <ProtectedRoute>
    <main className="overflow-hidden bg-[#040816] text-white">

      <Navbar />
      <br />
      <br />
      <Chat />

      <Footer />

    </main>
    </ProtectedRoute>

  );

}