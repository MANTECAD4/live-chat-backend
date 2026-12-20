import { UserRepository } from "@/domain/repositories/user.repository";

interface Params {
  userRepository: UserRepository;
}

export class GetMeInfoUserCase {
  private readonly userRepository: UserRepository;
  constructor(params: Params) {
    const { userRepository } = params;
    this.userRepository = userRepository;
  }
  public execute = async (clerkUserId: string) => {
    const localUser = await this.userRepository.getByExternalId(clerkUserId);
    return {
      user: localUser,
    };
  };
}
