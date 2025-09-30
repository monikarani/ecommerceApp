// services/UserService.js
import store from "../store";
import { APIKit, API_END_POINTS, live_url } from "../utils";

class UserService {
  constructor() {
    const token = '';
    APIKit.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    this.headers = {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  }

  login = (payload) => {
    return APIKit.post(live_url + API_END_POINTS.LOGIN, payload, {
      headers: this.headers,
    });
  };

  productList = () => {
    // ✅ Only 2 args (url, config)
    return APIKit.get(live_url + API_END_POINTS.PRODUCTLIST_API, {
      headers: this.headers,
    });
  };
}

export { UserService };
