import { eg } from '@cloudflare/util-en-garde';
import type { TypeFromCodec } from '@cloudflare/util-en-garde';

export const ApiKey = eg.object({
  password: eg.string,
  cf_challenge_response: eg.string.optional
});

export type ApiKey = TypeFromCodec<typeof ApiKey>;
