import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Camera } from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/store";
import { setUser } from "@/store/slices/authSlice";
import {
  useUpdateUserAvatarMutation,
  useUpdateUserInfoMutation,
} from "@/store/api/userApi";
import {
  profileInfoSchema,
  type ProfileInfoFormValues,
} from "@/schemas/profile";
import { getApiErrorMessage } from "@/lib/error";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";

export function ProfileInfoTab() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const [updateUserInfo, { isLoading: isUpdatingInfo }] =
    useUpdateUserInfoMutation();
  const [updateUserAvatar, { isLoading: isUpdatingAvatar }] =
    useUpdateUserAvatarMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileInfoFormValues>({
    resolver: zodResolver(profileInfoSchema),
    defaultValues: {
      name: user?.name ?? "",
      email: user?.email ?? "",
      phoneNumber: user?.phoneNumber ? String(user.phoneNumber) : "",
      password: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name ?? "",
        email: user.email ?? "",
        phoneNumber: user.phoneNumber ? String(user.phoneNumber) : "",
        password: "",
      });
    }
  }, [user, reset]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== "string") return;
      try {
        const res = await updateUserAvatar({ avatar: reader.result }).unwrap();
        dispatch(setUser(res.user));
        toast.success("Avatar updated successfully!");
      } catch (err) {
        toast.error(getApiErrorMessage(err, "Failed to update avatar."));
      }
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = async (values: ProfileInfoFormValues) => {
    try {
      const res = await updateUserInfo(values).unwrap();
      dispatch(setUser(res.user));
      reset({ ...values, password: "" });
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update profile."));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className="h-20 w-20 border">
              <AvatarImage src={user?.avatar?.url} alt={user?.name} />
              <AvatarFallback className="text-lg">
                {user?.name?.slice(0, 2).toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <label
              htmlFor="avatar-upload"
              className="absolute -bottom-1 -right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border bg-background shadow-sm hover:bg-accent"
              aria-label="Upload avatar"
            >
              <Camera className="h-4 w-4" />
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                className="hidden"
                disabled={isUpdatingAvatar}
                onChange={handleAvatarChange}
              />
            </label>
          </div>
          <div>
            <p className="font-semibold">{user?.name}</p>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="profile-name">Full Name</Label>
              <Input id="profile-name" {...register("name")} />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="profile-email">Email Address</Label>
              <Input id="profile-email" type="email" {...register("email")} />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="profile-phone">Phone Number</Label>
              <Input id="profile-phone" {...register("phoneNumber")} />
              {errors.phoneNumber && (
                <p className="text-xs text-destructive">
                  {errors.phoneNumber.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="profile-password">Current Password</Label>
              <PasswordInput
                id="profile-password"
                placeholder="Confirm with current password"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-xs text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          <Button type="submit" disabled={isUpdatingInfo}>
            {isUpdatingInfo ? "Updating..." : "Update Profile"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
