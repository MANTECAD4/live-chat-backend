import { RegisterUserDto } from "@/application/dtos/user.dtos";
import { UserRepository } from "@/domain/repositories/user.repository";

interface Params {
  userRepository: UserRepository;
}

export class SetMeInfoUseCase {
  private readonly userRepository: UserRepository;
  constructor(params: Params) {
    const { userRepository } = params;
    this.userRepository = userRepository;
  }

  public execute = async (clerkUserId: string, data: RegisterUserDto) => {
    const localUser = await this.userRepository.register(clerkUserId, data);

    return {
      user: localUser,
    };
  };
}
