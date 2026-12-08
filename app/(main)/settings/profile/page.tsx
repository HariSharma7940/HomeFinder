import EditProfileForm from "@/components/forms/EditProfileForm";
import PageHeader from "@/components/ui/PageHeader";

export default function EditProfilePage() {
  return (
    <div className="mx-auto max-w-xl">
      <PageHeader title="Edit Profile" closeHref="/settings" />
      <div className="mt-6">
        <EditProfileForm />
      </div>
    </div>
  );
}