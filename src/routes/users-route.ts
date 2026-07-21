import { Elysia, t } from 'elysia';
import { registerUser } from '../services/users-service';

export const usersRoute = new Elysia({ prefix: '/api' })
  .post(
    '/users',
    async ({ body, set }) => {
      try {
        const result = await registerUser(body);
        set.status = 201; // Created
        return result;
      } catch (error: any) {
        if (error.message === 'email sudah digunakan') {
          set.status = 400; // Bad Request
          return { errors: 'email sudah digunakan' };
        }
        
        // Handle unexpected errors
        set.status = 500;
        return { errors: 'Internal Server Error' };
      }
    },
    {
      // Validasi body request
      body: t.Object({
        name: t.String(),
        email: t.String(),
        password: t.String(),
      }),
    }
  );
