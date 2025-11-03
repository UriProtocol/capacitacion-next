import useSWR from "swr";
import { axios, setBearerToken } from "@/lib/axios";
import { useEffect, useState } from "react";
import { useParams, useRouter, usePathname } from "next/navigation";

export const useAuth = ({ middleware, redirectIfAuthenticated } = {}) => {
  const router = useRouter();
  const params = useParams();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [redirectPath, setRedirectPath] = useState(null);
  const publicRoutePatterns = [
    "/factura",
    "/control_turnos",
    "/pantalla_turnos",
    /^\/control_turnos\/[^/]+\/ver$/,
    /^\/pantalla_turnos\/[^/]+\/ver$/,
  ];

  const normalize = (p) => (p ?? "").replace(/\/$/, "");

  const isPublicRoute = (p) => {
    const np = normalize(p);
    return publicRoutePatterns.some((pattern) =>
      typeof pattern === "string" ? pattern === np : pattern.test(np)
    );
  };

  const {
    data: user,
    error,
    mutate,
    isLoading,
  } = useSWR("/api/user", () =>
    axios
      .get("/api/user")
      .then((res) => res.data)
      .catch((error) => {
        if (error.response.status !== 409) throw error;

        router.push("/verify-email");
      })
      .finally(() => setLoading(false))
  );

  const csrf = () => axios.get("/sanctum/csrf-cookie");

  const register = async ({ setErrors, ...props }) => {
    await csrf();

    setErrors([]);

    return axios
      .post("/api/register", props)
      .then((res) => {
        mutate()
        return res
      })
      .catch((error) => {
        throw error;
      })
  };

  const login = async ({ setErrors, setStatus, ...props }) => {
    await csrf();

    setErrors([]);
    setStatus(null);

    return axios
      .post("/api/login", props)
      .then((res) => {
        mutate();
        setBearerToken(res.data.token);
        return res
      })
      .catch((error) => {
        setErrors(error.response.data.errors);
        throw error
      });
  };

  const forgotPassword = async ({ setErrors, setStatus, email }) => {
    await csrf();

    setErrors([]);
    setStatus(null);

    return axios
      .post("/api/forgot-password", { email })
      .then((response) => {
        setStatus(response.data.status)
        return response
      })
      .catch((error) => {
        if (error.response.status !== 422) throw error;

        setErrors(error.response.data.errors);
      });
  };

  const resetPassword = async ({ setErrors, setStatus, ...props }) => {
    await csrf();

    setErrors([]);
    setStatus(null);

    axios
      .post("/api/reset-password", { token: params.token, ...props })
      .then((response) =>
        router.push("/login?reset=" + btoa(response.data.status))
      )
      .catch((error) => {
        if (error.response.status !== 422) throw error;

        setErrors(error.response.data.errors);
      });
  };

  const resendEmailVerification = ({ setStatus }) => {
    axios
      .post("/email/verification-notification")
      .then((response) => setStatus(response.data.status));
  };

  const logout = async () => {
    if (!error) {
      await axios.post("/api/logout").then(() => mutate());
    }

    window.location.pathname = "/";
  };

  useEffect(() => {
    if (!loading) {
      if (middleware === "guest" && redirectIfAuthenticated && user) {
        router.push(redirectIfAuthenticated);
        return;
      }

      if (
        middleware === "guest" &&
        !user &&
        pathname !== "/" &&
        !isPublicRoute(pathname)
      ) {
        setRedirectPath(pathname);
        router.push("/");
        return;
      }

      if (middleware === "guest" && user && pathname === "/dashboard") {
        router.push("/");
        return;
      }

      if (pathname === "/verify-email" && user?.email_verified_at) {
        router.push(redirectIfAuthenticated || "/");
        return;
      }

      if (middleware === "auth" && error) {
        logout();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    user,
    error,
    loading,
    middleware,
    pathname,
    redirectIfAuthenticated,
    router,
    isLoading,
  ]);
  return {
    user,
    loading,
    redirectPath,
    register,
    login,
    forgotPassword,
    resetPassword,
    resendEmailVerification,
    logout,
    isLoading,
  };
};
