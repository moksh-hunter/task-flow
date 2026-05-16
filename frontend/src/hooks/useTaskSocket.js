import { useEffect } from "react";

export function useTaskSocket(token, onMessage) {
  useEffect(() => {
    if (!token) return undefined;

    const baseUrl = import.meta.env.VITE_WS_BASE_URL || "ws://localhost:8000/ws/tasks";
    const socket = new WebSocket(`${baseUrl}?token=${token}`);

    socket.onmessage = (event) => {
      try {
        onMessage(JSON.parse(event.data));
      } catch {
        onMessage({ event: "task.changed", payload: {} });
      }
    };

    return () => socket.close();
  }, [token, onMessage]);
}
