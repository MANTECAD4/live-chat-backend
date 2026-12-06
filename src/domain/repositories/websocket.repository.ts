export abstract class WebSocketRepository {
  abstract sendGlobalMessage: (
    message: string,
    excludedUsers?: string[],
  ) => void;

  abstract sendPersonalMessage: (message: string, id: string) => void;
  abstract deleteClient: (id: string) => void;
  abstract getActiveClients: (excludedIds?: string[]) => string[];
}
