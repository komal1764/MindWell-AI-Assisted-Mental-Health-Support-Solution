import Chat from "./Chat";

function UserChat() {
  const therapistId = "698a20454e63a8df3fafcbde"; // real therapist ObjectId
  return <Chat receiverId={therapistId} />;
}

export default UserChat;
