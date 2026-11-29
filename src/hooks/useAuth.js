import {
  signUpUser,
  loginUser,
  resetPassword,
  updatePassword,
  logoutUser,
  getCurrentUser,
} from "@/services/auth.service";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useSignUp = () => {
  return useMutation({
    mutationFn: signUpUser, //tells React Query which service function to execute.
  });
};

export const useLogIn = () => {
  return useMutation({
    mutationFn: loginUser,
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: resetPassword,
  });
};

export const useUpdatePassword = () => {
  return useMutation({
    mutationFn: updatePassword,
  });
};

export const useLogOut = () => {
  return useMutation({
    mutationFn: logoutUser,
  });
};

// we use query hook for getting data not passing them
export const useGetUser = () => {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    retry: false, // Avoid repeatedly retrying authentication failures.
  });
};
