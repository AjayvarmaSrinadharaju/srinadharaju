
import axiosInstance from "../apis/axiosinstance";
import { API_END_POINTS } from "../constants/endpoints";

// Signup API
export const signupApi = async (data) => {
  const response = await axiosInstance.post(
    API_END_POINTS.SIGNUP,
    data
  );

  return response;
};

// Signin API
export const signinApi = async (data) => {
  const response = await axiosInstance.post(
    API_END_POINTS.SIGNIN,
    data
  );

  return response;
};

// Forgot password API
export const forgotPasswordApi = async (data) => {
  const response = await axiosInstance.post(
    API_END_POINTS.FORGET_PASSWORD,
    data
  );

  return response;
};
