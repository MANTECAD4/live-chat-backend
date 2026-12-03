import { GroupMessage } from "@/domain/entities/group-message.entity";
import {
  Entity,
  Column,
  UpdateDateColumn,
  CreateDateColumn,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity()
export class Group {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ length: 50, type: "varchar" })
  name: string;

  @CreateDateColumn({ type: "timestamp", name: "created_at" })
  createdAt: number;

  @UpdateDateColumn({ type: "timestamp", name: "updated_at" })
  updatedAt: number;

  @OneToMany(() => GroupMessage, (groupMessage) => groupMessage.group)
  groupMessages: GroupMessage[];
}
