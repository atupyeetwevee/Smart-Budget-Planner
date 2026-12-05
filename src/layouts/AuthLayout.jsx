import { Outlet } from "react-router-dom";
import { cn } from "cn";
import { Card, CardContent } from "@/components/ui/card";
import AdsPage from "@/authpages/AdsPage";
import Footer from "@/components/Footer";

function AuthLayout({ className, ...props }) {
  return (
    <div className="flex max-h-screen flex-col items-center justify-center p-6 md:p-8">
      <div className="w-full max-w-sm md:max-w-4xl">
        <div className="flex flex-col gap-6">
          <Card className="overflow-hidden p-0">
            <CardContent className="grid p-0 md:grid-cols-2">
              <AdsPage />
              <Outlet />
            </CardContent>
          </Card>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
