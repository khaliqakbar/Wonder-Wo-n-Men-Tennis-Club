import { Button } from "@/components/ui/button";
import { deleteEventAction } from "@/libs/action";
import { getAccessTokenFromCookie } from "@/libs/utils";

interface EventActionContainerProps {
  id: string
  pathname: string
}

export default function EventActionContainer({ id, pathname }: EventActionContainerProps) {
  const token = getAccessTokenFromCookie()
  const handleDelete = async (id: string) => {
    await deleteEventAction(id, pathname, token)
  }

  return (
    <>
      <Button
        variant="link"
      >
        Edit
      </Button>
      <Button
        variant="link"
        className="text-red-500"
        onClick={() => handleDelete(id)}
      >
        Hapus
      </Button>
    </>
  );
}
