import conf from '../conf/config.js';
import {Client,Account,ID} from "appwrite"

export class AuthService{
    client = new Client();
    account;
    constructor(){
        this.client
           .setEndpoint(conf.appwriteUrl)
           .setProject(conf.appwriteProjectId );
        this.account= new Account(this.client)
    }

    // creating a new method to  use some services of appwrite which is wrapped by this wrapper :
    async createAccount({name,email,password}){
        try {
            const userAccount= await this.account.create({userId:ID.unique(),email,password,name});
            if(userAccount){
                // call another account
                return this.login({email,password});
            }
            else{
                return userAccount;
            }
        } catch (error) {
            throw error;
        }
    }
    async login({email,password}){
        try {
            return await this.account.createEmailPasswordSession({email,password});
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser(){
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite service :: getCurrentUser :: error",error);
        }
        return null;
    }

    async logout(){
        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite service :: logout :: error",error);
        }
    }
}

const authService =new AuthService();

export default authService