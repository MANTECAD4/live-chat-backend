interface Params {
  id: string;
  name: string;
  email: string;
  password: string;
}

export class UserEntity {
  public readonly id: string;
  public readonly name: string;
  public readonly email: string;
  public readonly password: string;
  constructor(params: Params) {
    const { id, name, email, password } = params;
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  static getFromObject = (object: Record<string, any>): UserEntity => {
    const { id, name, email, password } = object;
    return new UserEntity({ id, email, name, password });
  };
}
