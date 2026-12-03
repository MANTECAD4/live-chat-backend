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
} from "typeorm";

@Entity()
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ length: 50, type: "varchar" })
  name: string;

  @Column({ type: "varchar" })
  email: string;

  @Column({ type: "varchar" })
  password: string;

  @CreateDateColumn({ type: "timestamp", name: "created_at" })
  createdAt: Date;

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
