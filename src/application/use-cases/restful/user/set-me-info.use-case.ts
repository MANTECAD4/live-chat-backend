import { RegisterUserDto } from "@/application/dtos/user.dtos";
import { CustomError, ErrorCodes } from "@/domain/errors/custom-error";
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
    const usernameExists = await this.userRepository.getByUsername(
      data.username,
    );

    if (usernameExists) {
      throw CustomError.badRequest({
        title: "Invalid username",
        message: `username ${data.username} is already used`,
        code: ErrorCodes.ALREADY_REGISTERED,
      });
    }

    const localUser = await this.userRepository.register(clerkUserId, data);

    return {
      user: localUser,
    };
  };
}
