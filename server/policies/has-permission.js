"use strict";

// Admin routes only: lets the request through when the admin user may run
// `action` on the content type named in the request.
const requestedUid = (ctx) =>
  ctx.params?.contentType ??
  ctx.request?.query?.contentType ??
  ctx.request?.body?.contentType;

module.exports = (policyContext, config = {}) => {
  const uid = requestedUid(policyContext);
  const ability = policyContext.state?.userAbility;
  if (!ability) return false;

  // Exporting everything at once needs read access to every api:: type.
  const uids = uid
    ? [uid]
    : Object.keys(strapi.contentTypes).filter((key) => key.startsWith("api::"));

  const actions = [config.actions ?? []].flat();
  return (
    uids.length > 0 &&
    uids.every(
      (u) =>
        u.startsWith("api::") &&
        actions.every((action) => ability.can(action, u))
    )
  );
};
