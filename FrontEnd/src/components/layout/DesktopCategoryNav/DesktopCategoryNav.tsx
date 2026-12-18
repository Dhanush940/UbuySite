import { useNavigate } from "react-router-dom";
import { ChevronDown, Menu } from "lucide-react";
import { categoriesData } from "@/data/categories";
import { Navbar } from "../Navbar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function DesktopCategoryNav() {
  const navigate = useNavigate();

  return (
    <div className="hidden bg-primary text-primary-foreground lg:block">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="secondary"
              size="sm"
              className="h-9 gap-2 rounded-b-none rounded-t-md font-medium"
            >
              <Menu className="h-4 w-4" />
              All Categories
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-60">
            {categoriesData.map((category) => (
              <DropdownMenuItem
                key={category.id}
                onClick={() =>
                  navigate(
                    `/products?category=${encodeURIComponent(category.title)}`
                  )
                }
              >
                <img
                  src={category.imageUrl}
                  alt=""
                  className="h-5 w-5 rounded object-cover"
                />
                <span className="truncate">{category.title}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Navbar />

        <div className="text-xs text-primary-foreground/80">
          Free shipping on orders over $100
        </div>
      </div>
    </div>
  );
}
