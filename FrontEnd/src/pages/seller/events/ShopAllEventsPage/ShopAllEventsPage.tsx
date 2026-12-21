import { Link } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useGetSellerQuery } from "@/store/api/authApi";
import { useGetShopEventsQuery } from "@/store/api/catalogApi";
import { useDeleteShopEventMutation } from "@/store/api/sellerApi";
import { getApiErrorMessage } from "@/lib/error";
import { ROUTES } from "@/routes/paths";
import { SellerDashboardLayout } from "@/components/seller/SellerDashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function ShopAllEventsPage() {
  const { data: seller } = useGetSellerQuery();
  const { data: events = [], isLoading } = useGetShopEventsQuery(
    seller?._id ?? "",
    { skip: !seller?._id }
  );
  const [deleteEvent] = useDeleteShopEventMutation();

  const handleDelete = async (id: string, name: string) => {
    try {
      await deleteEvent(id).unwrap();
      toast.success(`Deleted ${name}`);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete event."));
    }
  };

  return (
    <SellerDashboardLayout
      title="All Events"
      description="Manage your active promotional events."
      actions={
        <Button asChild size="sm">
          <Link to={ROUTES.DASHBOARD_CREATE_EVENT}>
            <Plus className="h-4 w-4" />
            Create Event
          </Link>
        </Button>
      }
    >
      <Card>
        <CardContent className="pt-6">
          {isLoading ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Loading events...
            </p>
          ) : events.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No events found.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Ends</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {events.map((event) => (
                  <TableRow key={event._id}>
                    <TableCell className="font-medium">{event.name}</TableCell>
                    <TableCell>${event.discountPrice.toFixed(2)}</TableCell>
                    <TableCell>{event.stock}</TableCell>
                    <TableCell>
                      {new Date(event.Finish_Date).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => handleDelete(event._id, event.name)}
                        aria-label={`Delete ${event.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </SellerDashboardLayout>
  );
}
