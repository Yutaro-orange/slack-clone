export class User {
    id!: string;
    name!: string;
    email!: string;
    thombnailUrl?: string;
    constructor(data: User) {
        Object.assign(this, data);
    }
}