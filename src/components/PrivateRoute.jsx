import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useUser } from '../context/UserContext.jsx';

// 路由守卫：未登录访问受保护页面时重定向到登录页，
// 并把原地址记在 state.from 里，登录成功后跳回原页面
export default function PrivateRoute() {
  const { currentUser } = useUser();
  const location = useLocation();

  if (!currentUser) {
    return (
      <Navigate
        to="/auth"
        state={{ from: location.pathname + location.search }}
        replace
      />
    );
  }
  return <Outlet />;
}
