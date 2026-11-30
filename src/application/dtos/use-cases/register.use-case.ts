import { RegisterDto } from "@/application/dtos/user.dtos";
import { CustomError, ErrorCodes } from "@/domain/errors/custom-error";
import { UserRepository } from "@/domain/repositories/user.repository";
import { HasherService } from "@/domain/services/hasher.service";

interface Params {
  userRepository: UserRepository;
  strongHasher: HasherService;
  // TODO: add websocket message sender to notify other users that somebody joineds
}

export class RegisterUseCase {
  private readonly userRepository: UserRepository;
  private readonly strongHasher: HasherService;
  constructor(params: Params) {
    const { strongHasher, userRepository } = params;
    this.userRepository = userRepository;
    this.strongHasher = strongHasher;
  }
  public execute = async (data: RegisterDto) => {
    const userRegistered = await this.userRepository.getByEmail(data.email);
    if (userRegistered) {
      throw CustomError.badRequest({
        title: "Register failed",
        message: "Email already registered.",
        code: ErrorCodes.BAD_REQUEST,
        details: null,
      });
    }

    const id = crypto.randomUUID();
    const hashedPassword = await this.strongHasher.hash(data.password);
    const { password, ...rest } = await this.userRepository.register({
      ...data,
      id,
      password: hashedPassword,
    });

    return {
      user: rest,
    };
  };
}
