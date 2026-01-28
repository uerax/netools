export interface IPInfo {
    ip: string;
    location: string;
    status: string;
    isConnected: boolean;
    latency: string;
}

export interface NetworkStatus {
    domestic: IPInfo;
    foreign: IPInfo;
}
