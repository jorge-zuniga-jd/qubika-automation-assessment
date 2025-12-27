export class User {
    email: string;
    password: string;
    category: string;
    subCategory: string;

    constructor(email: string, password: string, category: string, subCategory: string) {
        this.email = email;
        this.password = password;
        this.category = category;
        this.subCategory = subCategory;
    }
}

export function generateUser(): User {
    const randomSuffix = Math.floor(Math.random() * 1000).toString();
    const email = `JorgeUSR_${randomSuffix}@qubika.com`;
    const password = 'JorgePWD';
    const category = `Cat_Jorge_${randomSuffix}`;
    const subCategory = `Subcat_Jorge_${randomSuffix}`;
    return new User(email, password, category, subCategory);
}