import { Link, useNavigate } from "react-router-dom";
import {
  KeyRound,
  LogOut,
  MapPin,
  RotateCcw,
  Shield,
  ShoppingBag,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/store";
import { useLogoutUserMutation } from "@/store/api/authApi";
import { clearUser } from "@/store/slices/authSlice";
import { getApiErrorMessage } from "@/lib/error";
import { ROUTES } from "@/routes/paths";
import { ProfileInfoTab } from "@/components/profile/ProfileInfoTab";
import { UserOrdersTab } from "@/components/profile/UserOrdersTab";
import { ChangePasswordTab } from "@/components/profile/ChangePasswordTab";
import { AddressBookTab } from "@/components/profile/AddressBookTab";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ProfilePage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const [logoutUser, { isLoading: isLoggingOut }] = useLogoutUserMutation();

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();
      dispatch(clearUser());
      toast.success("Logged out successfully");
      navigate(ROUTES.LOGIN);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to log out."));
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Account</h1>
          <p className="text-sm text-muted-foreground">
            Manage your profile, orders, addresses, and security settings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {user?.role === "Admin" && (
            <Button asChild variant="outline" size="sm">
              <Link to={ROUTES.ADMIN_DASHBOARD}>
                <Shield className="h-4 w-4" />
                Admin Dashboard
              </Link>
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            <LogOut className="h-4 w-4" />
            {isLoggingOut ? "Logging out..." : "Log Out"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="flex h-auto flex-wrap justify-start gap-1">
          <TabsTrigger value="profile" className="gap-2">
            <UserIcon className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="orders" className="gap-2">
            <ShoppingBag className="h-4 w-4" />
            Orders
          </TabsTrigger>
          <TabsTrigger value="refunds" className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Refunds
          </TabsTrigger>
          <TabsTrigger value="password" className="gap-2">
            <KeyRound className="h-4 w-4" />
            Password
          </TabsTrigger>
          <TabsTrigger value="addresses" className="gap-2">
            <MapPin className="h-4 w-4" />
            Addresses
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <ProfileInfoTab />
        </TabsContent>

        <TabsContent value="orders">
          <UserOrdersTab />
        </TabsContent>

        <TabsContent value="refunds">
          <UserOrdersTab refundsOnly />
        </TabsContent>

        <TabsContent value="password">
          <ChangePasswordTab />
        </TabsContent>

        <TabsContent value="addresses">
          <AddressBookTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
