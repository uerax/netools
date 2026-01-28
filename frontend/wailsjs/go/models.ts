export namespace main {
	
	export class IPInfo {
	    ip: string;
	    location: string;
	    status: string;
	    isConnected: boolean;
	    latency: string;
	
	    static createFrom(source: any = {}) {
	        return new IPInfo(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ip = source["ip"];
	        this.location = source["location"];
	        this.status = source["status"];
	        this.isConnected = source["isConnected"];
	        this.latency = source["latency"];
	    }
	}
	export class NetworkStatus {
	    domestic: IPInfo;
	    foreign: IPInfo;
	
	    static createFrom(source: any = {}) {
	        return new NetworkStatus(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.domestic = this.convertValues(source["domestic"], IPInfo);
	        this.foreign = this.convertValues(source["foreign"], IPInfo);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

