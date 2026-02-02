import { useAuth } from "@clerk/clerk-react";

function ChatPage() {
  const { signOut } = useAuth();
  return (
    <div>
      <h1>Chat Page</h1>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}
export default ChatPage;
