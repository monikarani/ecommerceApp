import { UserService } from "../services";
import { ACTION_TYPES } from "../actions/actionTypes";
import { showToast, Strings } from "../utils";
import { Alert } from "react-native";

export const productListApi = (payload, callback) => {
  return (dispatch) => {

    const onSuccess = ({ data, status }) => {
      if (status === 200) {
        dispatch({
          type: ACTION_TYPES.PRODUCT_LIST,
          payload: data,
        });
        if (callback) callback(data?.data ?? []);
      } else {
        showToast({ type: "error", message: data?.message });
        if (callback) callback(false);
      }
    };

    const onError = (error) => {

      const errorMsg =
        error.response?.data?.message ??
        error?.message ??
        Strings.SOMETHING_WRONG;

      Alert.alert("", errorMsg, [{ text: "ok" }]);
      showToast({ type: "error", message: errorMsg });

      if (callback) callback(false);
    };

    new UserService().productList().then(onSuccess).catch(onError);
  };
};
