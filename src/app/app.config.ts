import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { TokenInterceptor } from './interceptores/token.interceptor';

export const appConfig = {
  providers: [
    provideHttpClient(
      withInterceptors([TokenInterceptor])
    )
  ]
};
