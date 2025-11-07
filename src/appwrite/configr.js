import conf from '../conf/config'
import { Client, ID, TablesDB, Storage, Query } from "appwrite"

export class Service {
    client = new Client();
    databases;
    bucket;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.databases = new TablesDB(this.client);
        this.bucket = new Storage(this.client);
    }
    // creating a post by user:
    async createPost({ title, slug, content, featuredImage, status, userId }) {
        try {
            return await this.databases.createRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                documentId: slug,
                data: {
                    title,
                    slug,
                    content,
                    featuredImage,
                    status,
                    userId,
                }
            })
        } catch (error) {
            console.log("Appwrite Service :: createPost :: error ", error);
        }
    }

    async updatePost(slug, { title, content, featuredImage, status }) {
        try {
            return await this.databases.updateRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                documentId: slug,
                data: {
                    title,
                    content,
                    featuredImage,
                    status,
                },
            })
        } catch (error) {
            console.log("Appwrite Service :: updatePost :: error ", error);
        }
    }

    async deletePost(slug) {
        try {
            await this.databases.deleteRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                documentId: slug,
            });
            return true;
        } catch (error) {
            console.log("Appwrite Service :: deletePost :: error", error);
            return false;
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getRow({
                databaseId:conf.appwriteDatabaseId,
                tableId:conf.appwriteCollectionId,
                documentId:slug
            })
        } catch (error) {
            console.log("Appwrite Service :: getPost :: error",error);
            return false;
        }
    }
    async getPosts(queries=[Query.equal("status","active")]){
        try {
            return await this.databases.listRows({
                databaseId:conf.appwriteDatabaseId,
                tableId:conf.appwriteCollectionId,
                queries,
            })
        } catch (error) {
            console.log("Appwrite Service :: getPosts :: error",error);
            return false;
        }
    }
    //File upload service :
    
    async uploadFile(FileId){
        try {
            return await this.bucket.createFile({
                bucketId:conf.appwriteBucketId,
                fileId:ID.unique(),
                file : FileId,
            })
        } catch (error) {
            console.log("Appwrite Service :: getPosts :: error",error);
            return false;
        }
    }
    async deleteFile(FileId){
        try {
            await this.bucket.deleteFile({
                bucketId:conf.appwriteBucketId,
                fileId:FileId,
            })
            return true;
        } catch (error) {
            console.log("Appwrite Service :: getPosts :: error",error);
            return false;
        }
    }
    getFilePreview(FileId){
        return this.bucket.getFilePreview({
            bucketId:conf.appwriteBucketId,
            fileId:FileId
        })
    }
};

const service = new Service();
export default service;