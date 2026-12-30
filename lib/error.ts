import { AxiosError } from "axios";
import { toast } from "sonner";

type ApiErrorBody = {
  message?: string;
  detail?: string | ValidationDetail[];
};

type ValidationDetail = {
  msg: string;
  loc: string | string[];
};

const isValidationDetailArray = (
  detail: ApiErrorBody["detail"],
): detail is ValidationDetail[] => Array.isArray(detail);

const processError = (error: AxiosError, cb?: CallableFunction) => {
  let msg = "";
  const isProdEnv = process.env.NODE_ENV === "production";
  const data = error.response?.data as ApiErrorBody | undefined;

  if (data?.message) {
    msg = data.message;

    if (!cb) {
      toast.error(msg);
    } else {
      cb(msg);
    }
    return msg;
  }

  if (data?.detail && isValidationDetailArray(data.detail)) {
    data.detail.map((det) => {
      msg = det?.msg;
      const field = det?.loc?.slice(-1);
      msg = `${field}:${msg}`;
      if (msg) {
        if (!cb) {
          toast.error(msg);
        } else {
          cb(msg);
        }
        return msg;
      }
      return "incomplete or incorrect details";
    });
  } else if (data?.detail && typeof data.detail === "string") {
    msg = data.detail;

    if (msg == "Invalid Credentials") {
      window.location.href = "/sign-in";
    }

    if (cb) {
      cb(msg);
    } else {
      toast.error(msg);
    }
    return msg;
  } else if (error.response?.status === 422) {
    toast.message("incomplete or incorrect details");
    return "incomplete or incorrect details";
  } else if (error.response?.status && error.response.status >= 500) {
    toast.error("We could not connect to the server");
    return "We could not connect to the server";
  } else {
    if (!isProdEnv) {
      console.error({ error });
    }
    toast.error("An Error Occurred");
  }
};

export default processError;
