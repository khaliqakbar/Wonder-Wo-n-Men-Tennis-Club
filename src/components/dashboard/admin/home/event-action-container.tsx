import { Button } from "@/components/ui/button";
import { deleteEventAction } from "@/libs/action";

interface EventActionContainerProps {
  token: string
  id: string
  pathname: string
}

export default function EventActionContainer({ id, pathname, token }: EventActionContainerProps) {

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
