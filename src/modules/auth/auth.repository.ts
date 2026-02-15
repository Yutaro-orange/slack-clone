import api from '../../lib/api';
import { User } from '../users/user.entity';

export const authRepository = {
    async signup(name: string, email: string, password: string)
    //Userとtokenを返す
     :Promise< { user: User; token: string} > {
        //APIリクエストを送信して、サインアップ処理を実行
        const result = await api.post('/auth/signup', {
            name,
            email,
            password
        });

        const { user, token } = result.data;
        return { user: new User(user), token };
    },

    async signin(email: string, password: string): Promise<{ user: User; token: string}> {
        const result = await api.post('/auth/signin', {
            email,
            password
        });
    return { user: new User(result.data.user), token: result.data.token };
    }
}