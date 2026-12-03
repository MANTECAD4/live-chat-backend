import { GroupMessage } from "@/domain/entities/group-message.entity";
import {
  Entity,
  Column,
  UpdateDateColumn,
  CreateDateColumn,
  OneToMany,
  PrimaryGeneratedColumn,
  DeleteDateColumn,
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
  
      @DeleteDateColumn({ name: "deleted_at" })
      deletedAt?: Date;

  @OneToMany(() => GroupMessage, (groupMessage) => groupMessage.group)
  groupMessages: GroupMessage[];
}
