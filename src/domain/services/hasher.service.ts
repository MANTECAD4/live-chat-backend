export abstract class HasherService {
  abstract hash: (text: string) => Promise<string>;
  abstract compare: (inputText: string, hashed: string) => Promise<boolean>;
}
