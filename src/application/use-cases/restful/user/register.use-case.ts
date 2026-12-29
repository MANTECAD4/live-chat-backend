import { RegisterUserDto } from "@/application/dtos/user.dtos";
import {
  RequestType,
  WebSocketRequest,
} from "@/application/dtos/ws-request.dto";
import { CustomError } from "@/domain/errors/custom-error";
import { UserRepository } from "@/domain/repositories/user.repository";
import { Notifier } from "@/domain/services/notifier.service";

interface Params {
  userRepository: UserRepository;
  notifier: Notifier;
}

export class RegisterUseCase {
  private readonly userRepository: UserRepository;
  private readonly notifier: Notifier;
  constructor(params: Params) {
    const { userRepository, notifier } = params;
    this.userRepository = userRepository;
    this.notifier = notifier;
  }

  public execute = async (clerkUserId: string, data: RegisterUserDto) => {
    const usernameExists = await this.userRepository.getByUsername(
      data.username,
    );

    if (usernameExists) {
      throw CustomError.badRequest(`username ${data.username} is already used`);
    }

    const localUser = await this.userRepository.register(clerkUserId, data);

    const userRegisteredMsg: WebSocketRequest = {
      type: RequestType.REGISTER,
      payload: localUser,
    };

    this.notifier(userRegisteredMsg);

    return {
      user: localUser,
    };
  };
}
