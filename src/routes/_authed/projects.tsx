import { ImageUploader } from "@/components/ImageUploader";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authed/projects")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="p-4">
      <ImageUploader />
      Recent Uploads
    </div>
  );
}
