import { ref, computed, watch, watchEffect } from "vue";
import { defineStore } from "pinia";
import { adminCheckAuth, adminLogin } from "@/api/admin/user.api";
import { userCheckAuth, userLogin, userLogout } from "@/api/shop/user.api";
import { useAppStore } from "./store.app";

export const useUserStore = defineStore("user", () => {
  const isAuthenticated = ref(false);
  const role = ref(null);
  const userData = ref();
  const _token = ref();
  const _checkAuth = ref(false);

  const token = computed(() => _token.value);

  const setToken = (value, roleData = null) => {
    _token.value = value;
    isAuthenticated.value = true;
    const _role = localStorage.getItem("role");
    role.value = roleData;

    if (roleData && _role != roleData) {
      localStorage.setItem("role", roleData);
    }
    if (_role && !roleData) {
      localStorage.removeItem("role");
    }
  };

  const initUser = (data, role = null) => {
    if (data) {
      setToken(data.token, role);
      userData.value = { ...data.meta, login: data.login };
    }
  };

  const resetUser = () => {
    _token.value = null;
    isAuthenticated.value = false;
    localStorage.removeItem("role");
    localStorage.removeItem("token");
    role.value = null;
    useAppStore.value = null;
  };

  const login = async (user, admin = false) => {
    try {
      let responseToken;
      if (admin) {
        responseToken = await adminLogin(user, admin);
        if (responseToken) {
          setToken(responseToken, "admin");
        }
      } else {
        responseToken = await userLogin(user);
        if (responseToken) {
          localStorage.removeItem("role");
          setToken(responseToken);
        }
      }
      if (responseToken) {
        localStorage.setItem("token", responseToken);
        userData.value = { ...user };
        return true;
      }
    } catch (e) {
      // const app = useAppStore();
      console.log(e);

      // app.setFlash(e.data.message);
    }
    return false;
  };

  const logout = async () => {
    try {
      if (_token.value) {
        await userLogout();
      }
    } catch (err) {
    } finally {
      resetUser();
    }

    return true;
  };

  const checkAuth = async () => {
    try {
      if (_checkAuth.value) {
        return;
      }
      _checkAuth.value = true;
      _token.value = localStorage.getItem("token");

      if (_token.value) {
        let res;
        const _role = localStorage.getItem("role");

        if (_role && _role === "admin") {
          res = await adminCheckAuth(_token.value);
        } else {
          res = await userCheckAuth(_token.value);
        }
        if (res) {
          initUser(res, _role);
          return true;
        }
      }
    } catch {}

    resetUser();
    return false;
  };

  return {
    isAuthenticated,
    role,
    userData,
    token,
    login,
    logout,
    setToken,
    checkAuth,
  };
});
