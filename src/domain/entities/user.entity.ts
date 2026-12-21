import { GroupMessage } from "@/domain/entities/group-message.entity";
import { Group } from "@/domain/entities/group.entity";
import { PrivateMessage } from "@/domain/entities/private-message.entity";
import {
  Entity,
  Column,
  CreateDateColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
  PrimaryGeneratedColumn,
  DeleteDateColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity()
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ unique: true, type: "varchar" })
  clerkUserId: string;

  @Column({ length: 50, type: "varchar", unique: true })
  username: string;

  @Column({ length: 50, type: "varchar", name: "display_name" })
  displayName: string;

  @Column({ type: "varchar" })
  email: string;

  @Column({ type: "varchar", name: "avatar_url", nullable: true })
  avatarUrl: string | null;

  @CreateDateColumn({ type: "timestamp", name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamp", name: "updated_at" })
  updatedAt: Date;

  @DeleteDateColumn({ name: "deleted_at" })
  deletedAt?: Date;

  @ManyToMany(() => Group)
  @JoinTable()
  groups: Group[];

  @OneToMany(() => GroupMessage, (groupMessage) => groupMessage.sender)
  sentGroupMessages: GroupMessage[];

  @OneToMany(() => PrivateMessage, (privateMessage) => privateMessage.sender)
  sentPrivateMessages: PrivateMessage[];

  @OneToMany(() => PrivateMessage, (privateMessage) => privateMessage.reciever)
  recievedPrivateMessages: PrivateMessage[];
}
