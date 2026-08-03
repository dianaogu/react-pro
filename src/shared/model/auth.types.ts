export interface AuthContextModel {
  token: string;
  refreshToken: string;
  user: string;
  name: string;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

export type UseAuthStrategy = () => {
    isAuthenticated: boolean;
    isReady: boolean;
};