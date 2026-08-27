import { ActivatedRouteSnapshot, CanActivateFn, RouterStateSnapshot } from '@angular/router';
import { getToken } from '../http/auth';
export const authGuard: CanActivateFn = async (route, state) => {
  const token = await getToken();
  return !!token;
};
