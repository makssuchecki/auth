import { UserManager } from "oidc-client-ts";

export const userManager = new UserManager({
  authority: "http://localhost:9000/application/o/frontend-app/",
  client_id: "xIhKdr4idvwzmkTD7Q1ejx6PkVHQb8uTDEMHrKDp",
  redirect_uri: "http://localhost:5173/",
  response_type: "code",
  scope: "openid profile email",
});