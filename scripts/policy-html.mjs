import { policies, policyMeta } from '../public/policy-data.mjs';
import { e } from '../public/ui.mjs';

export { policies, policyMeta };

export function withPolicyMeta(shell,path) {
  const { title,description } = policyMeta(path);
  const label = e(title);
  const summary = e(description);
  return shell.replace(/<title>[^<]*<\/title>/,'<title>'+label+'</title>')
    .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+summary+'">')
    .replace(/<meta property="og:title" content="[^"]*">/,'<meta property="og:title" content="'+label+'">')
    .replace(/<meta property="og:description" content="[^"]*">/,'<meta property="og:description" content="'+summary+'">');
}
