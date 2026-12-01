import { Entity, Column, PrimaryColumn } from "typeorm";
interface Params {
  id: string;
  name: string;
  email: string;
  password: string;
}

@Entity()
export class User {
  @PrimaryColumn("uuid")
  public readonly id: string;

  @Column({ length: 50, type: "varchar" })
  public readonly name: string;

  @Column("varchar")
  public readonly email: string;

  @Column("varchar")
  readonly password: string;
  @Column("bigint", {
    default: Date.now(),
    transformer: {
      to: (value: number) => value,
      from: (value: string) => Number(value),
    },
  })
  readonly createdAt: number;

  private constructor(params?: Params) {
    if (!params) return;
    const { id, name, email, password } = params;
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  static getFromObject = (object: Record<string, any>): User => {
    const { id, name, email, password } = object;
    return new User({ id, email, name, password });
  };
}
