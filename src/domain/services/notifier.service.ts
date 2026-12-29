import { WebSocketRequest } from "@/application/dtos/ws-request.dto";

export type Notifier = (request: WebSocketRequest) => void;
