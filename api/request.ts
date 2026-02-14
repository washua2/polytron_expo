import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios';

class HttpClient {
    private instances: Map<string, AxiosInstance> = new Map();

    constructor() {
        this.createInstance('default', 'https://api.xxx.cn/prod-api');
    }

    private createInstance(name: string, baseURL: string) {
        const instance = axios.create({
            baseURL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.setupInterceptors(instance);
        this.instances.set(name, instance);
    }

    private setupInterceptors(instance: AxiosInstance) {
        // 请求拦截器
        instance.interceptors.request.use(
            (config) => {
                const token = localStorage.getItem('token');
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        // 响应拦截器
        instance.interceptors.response.use(
            (response) => {
                // 统一处理响应数据
                const code = response.data.code;
                if (code === 200) {
                    return response.data;
                }
                if (code === 401) {
                    localStorage.removeItem('token');
                    return Promise.reject(response.data);
                } else {
                    return Promise.reject(response.data);
                }
            },
            (error) => {
                // 统一处理错误
                return Promise.reject(error);
            }
        );
    }

    public getInstance(name = 'default'): AxiosInstance {
        const instance = this.instances.get(name);
        if (!instance) {
            throw new Error(`No instance found for ${name}`);
        }
        return instance;
    }

    public async get<T>(
        url: string,
        config?: AxiosRequestConfig,
        instanceName = 'default'
    ): Promise<T> {
        return this.getInstance(instanceName).get(url, config);
    }

    public async post<T>(
        url: string,
        data?: any,
        config?: AxiosRequestConfig,
        instanceName = 'default'
    ): Promise<T> {
        return this.getInstance(instanceName).post(url, data, config);
    }

    public async put<T>(
        url: string,
        data?: any,
        config?: AxiosRequestConfig,
        instanceName = 'default'
    ): Promise<T> {
        return this.getInstance(instanceName).put(url, data, config);
    }

    public async delete<T>(
        url: string,
        config?: AxiosRequestConfig,
        instanceName = 'default'
    ): Promise<T> {
        return this.getInstance(instanceName).delete(url, config);
    }
}

const http = new HttpClient();

export default http;
