export abstract class WebSocketRepository {
  abstract sendGlobalMessage: (
    message: string,
    excludedUsers?: string[],
  ) => void;
  abstract deleteClient: (id: string) => void;
}
