import { LoginDto } from "@/application/dtos/user.dtos";
import { CustomError, ErrorCodes } from "@/domain/errors/custom-error";
import { UserRepository } from "@/domain/repositories/user.repository";
import { HasherService } from "@/domain/services/hasher.service";
import { TokenProvider } from "@/domain/services/token-provider.service";

interface Params {
  tokenProvider: TokenProvider;
  userRepository: UserRepository;
  strongHasher: HasherService;
}

export class LoginUseCase {
  private readonly tokenProvider: TokenProvider;
  private readonly userRepository: UserRepository;
  private readonly strongHasher: HasherService;
  constructor(params: Params) {
    const { strongHasher, tokenProvider, userRepository } = params;
    this.tokenProvider = tokenProvider;
    this.userRepository = userRepository;
    this.strongHasher = strongHasher;
  }

  public execute = async (data: LoginDto, accessTokenDuration: number) => {
    const user = await this.userRepository.getByEmail(data.email);
    if (!user) {
      throw CustomError.badRequest({
        title: "Invalid credentials",
        message: `Login failed. Your credentials are incorrect`,
        code: ErrorCodes.BAD_REQUEST,
        details: null,
      });
    }

    const passwordMatches = await this.strongHasher.compare(
      data.password,
      user.password,
    );

    if (!passwordMatches) {
      throw CustomError.badRequest({
        title: "Invalid credentials",
        message: `Login failed. Your credentials are incorrect`,
        code: ErrorCodes.BAD_REQUEST,
        details: null,
      });
    }

    const accessToken = this.tokenProvider.generate(
      {
        sub: { id: user.id, name: user.name, email: user.email },
        type: "access",
      },
      accessTokenDuration,
    );

    const { password, ...rest } = user;
    return { accessToken, user: rest };
  };
}
