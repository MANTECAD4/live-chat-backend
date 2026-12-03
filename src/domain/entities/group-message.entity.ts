import { Group } from "@/domain/entities/group.entity";
import { User } from "@/domain/entities/user.entity";
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity()
export class GroupMessage {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "text" })
  content: string;

  @Column({ type: "uuid", name: "sender_id" })
  senderId: string;

  @Column({ type: "uuid", name: "group_id" })
  groupId: string;

  @CreateDateColumn({ type: "timestamp", name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamp", name: "updated_at" })
  updatedAt: Date;

  @DeleteDateColumn({ name: "deleted_at" })
  deletedAt?: Date;

  @ManyToOne(() => User, (user) => user.sentGroupMessages)
  @JoinColumn({ name: "sender_id" })
  sender: User;

  @ManyToOne(() => Group, (group) => group.groupMessages)
  @JoinColumn({ name: "group_id" })
  group: Group;
}
