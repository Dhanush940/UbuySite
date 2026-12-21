import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus } from "lucide-react";
import { toast } from "sonner";
import { useGetSellerQuery } from "@/store/api/authApi";
import { useCreateProductMutation } from "@/store/api/sellerApi";
import {
  createProductSchema,
  type CreateProductFormValues,
} from "@/schemas/seller";
import { categoriesData } from "@/data/categories";
import { getApiErrorMessage } from "@/lib/error";
import { ROUTES } from "@/routes/paths";
import { SellerDashboardLayout } from "@/components/seller/SellerDashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function ShopCreateProductPage() {
  const navigate = useNavigate();
  const { data: seller } = useGetSellerQuery();
  const [images, setImages] = useState<string[]>([]);
  const [createProduct, { isLoading }] = useCreateProductMutation();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProductFormValues>({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "",
      tags: "",
      originalPrice: "",
      discountPrice: "",
      stock: "",
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const onSubmit = async (values: CreateProductFormValues) => {
    if (!seller?._id) return;
    if (images.length === 0) {
      toast.error("Please upload at least one product image");
      return;
    }

    try {
      await createProduct({
        name: values.name,
        description: values.description,
        category: values.category,
        tags: values.tags || undefined,
        originalPrice: values.originalPrice
          ? Number(values.originalPrice)
          : undefined,
        discountPrice: Number(values.discountPrice),
        stock: Number(values.stock),
        shopId: seller._id,
        images,
      }).unwrap();
      toast.success("Product created successfully!");
      navigate(ROUTES.DASHBOARD_PRODUCTS);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to create product."));
    }
  };

  return (
    <SellerDashboardLayout
      title="Create Product"
      description="Add a new product to your store catalog."
    >
      <Card>
        <CardContent className="pt-6">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <div className="space-y-1.5">
              <Label htmlFor="prod-name">Product Name</Label>
              <Input id="prod-name" {...register("name")} />
              {errors.name && (
                <p className="text-xs text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="prod-desc">Description</Label>
              <Textarea id="prod-desc" rows={4} {...register("description")} />
              {errors.description && (
                <p className="text-xs text-destructive">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="prod-category">Category</Label>
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="prod-category">
                        <SelectValue placeholder="Choose a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categoriesData.map((cat) => (
                          <SelectItem key={cat.id} value={cat.title}>
                            {cat.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.category && (
                  <p className="text-xs text-destructive">
                    {errors.category.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-tags">Tags (Optional)</Label>
                <Input
                  id="prod-tags"
                  placeholder="e.g. electronics, audio"
                  {...register("tags")}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="prod-orig-price">Original Price</Label>
                <Input
                  id="prod-orig-price"
                  type="number"
                  {...register("originalPrice")}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-disc-price">Price (With Discount)</Label>
                <Input
                  id="prod-disc-price"
                  type="number"
                  {...register("discountPrice")}
                />
                {errors.discountPrice && (
                  <p className="text-xs text-destructive">
                    {errors.discountPrice.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-stock">Stock</Label>
                <Input id="prod-stock" type="number" {...register("stock")} />
                {errors.stock && (
                  <p className="text-xs text-destructive">
                    {errors.stock.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="prod-images">Product Images</Label>
              <div className="flex flex-wrap items-center gap-3">
                <label
                  htmlFor="prod-images"
                  className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground hover:bg-muted/50"
                >
                  <ImagePlus className="mb-1 h-5 w-5" />
                  Upload
                  <input
                    id="prod-images"
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>
                {images.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`Preview ${idx + 1}`}
                    className="h-20 w-20 rounded-md border object-cover"
                  />
                ))}
              </div>
            </div>

            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Creating..." : "Create Product"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </SellerDashboardLayout>
  );
}
