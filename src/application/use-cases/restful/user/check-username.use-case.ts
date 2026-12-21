import { CheckUsernameDto } from "@/application/dtos/user.dtos";
import { UserRepository } from "@/domain/repositories/user.repository";

interface Params {
  userRepository: UserRepository;
}
export class CheckUsernameUseCase {
  private readonly userRepository: UserRepository;
  constructor(params: Params) {
    const { userRepository } = params;
    this.userRepository = userRepository;
  }

  public execute = async (data: CheckUsernameDto) => {
    const isAvailable = !Boolean(
      await this.userRepository.getByUsername(data.username),
    );
    return {
      isAvailable,
    };
  };
}
