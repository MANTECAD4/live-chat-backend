import { RegisterDto } from "@/application/dtos/user.dtos";
import { User } from "@/domain/entities/user.entity";
import { CustomError, ErrorCodes } from "@/domain/errors/custom-error";
import { UserRepository } from "@/domain/repositories/user.repository";
import { HasherService } from "@/domain/services/hasher.service";
import { TokenProvider } from "@/domain/services/token-provider.service";

interface Params {
  userRepository: UserRepository;
  strongHasher: HasherService;
  tokenProvider: TokenProvider;
  accessTokenDuration: number;
  // TODO: add websocket message sender to notify other users that somebody joined
}

export class RegisterUseCase {
  private readonly userRepository: UserRepository;
  private readonly strongHasher: HasherService;
  private readonly tokenProvider: TokenProvider;
  private readonly accessTokenDuration: number;
  constructor(params: Params) {
    const { strongHasher, userRepository, tokenProvider, accessTokenDuration } =
      params;
    this.userRepository = userRepository;
    this.tokenProvider = tokenProvider;
    this.strongHasher = strongHasher;
    this.accessTokenDuration = accessTokenDuration;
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
    const { password, ...rest } = await this.userRepository.register(
      User.getFromObject({
        ...data,
        id,
        password: hashedPassword,
      }),
    );

    const accessToken = this.tokenProvider.generate(
      { sub: { id }, type: "access" },
      this.accessTokenDuration,
    );
    console.log({ date: new Date(rest.createdAt), createdAt: rest.createdAt });
    return {
      accessToken,
      user: rest,
    };
  };
}
