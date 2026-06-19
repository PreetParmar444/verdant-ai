import Navbar from "@/components/layout/Navbar";

import CarbonCalculator from "@/components/carbon/CarbonCalculator";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
export default function CarbonPage() {

  return (
    <ProtectedRoute>
    <main className="min-h-screen bg-[#040816] text-white">

      <Navbar />
      <br />
      <br />
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-20">

        <CarbonCalculator />

      </div>

    </main>
    </ProtectedRoute>

  );

}