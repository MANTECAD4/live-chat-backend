import { Group } from "@/domain/entities/group.entity";

export abstract class GroupRepository {
  abstract getById: (id: string) => Promise<Group | null>;
  abstract getByEmail: (email: string) => Promise<Group | null>;
  abstract create: (data: any) => Promise<Group>;
}
