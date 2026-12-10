import { eg } from '@cloudflare/util-en-garde';
import type { TypeFromCodec } from '@cloudflare/util-en-garde';

export const Notification = eg.object({
  id: eg.string,
  type: eg.string.optional,
  title: eg.string,
  body: eg.string.optional,
  footerText: eg.string.optional,
  footerLinkText: eg.string.optional,
  footerLinkUrl: eg.string.optional,
  dismissible: eg.boolean,
  scope: eg.string.optional
});

export type Notification = TypeFromCodec<typeof Notification>;
