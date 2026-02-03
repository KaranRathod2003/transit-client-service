export interface ClientConfig{
    clientId: string;
    name:string;
    branding:{
        primaryColor: string;
        logoUrl: string;
    };
    status: 'ACTIVE' | 'INACTIVE';
}

export const clients: ClientConfig[] = [
    {clientId: "metro_mumbai",
        name: "Mumbai Metro",
        branding: {
            primaryColor: "#0057D9",
            logoUrl: "https://mock.cdn/mumbai-logo.png"
    },
    status: "ACTIVE"
},
    {clientId: "metro_thane",
        name: "Thane Metro",
        branding: {
            primaryColor: "#6A1B9A",
            logoUrl: "https://mock.cdn/thane-logo.png"
    },
    status: "INACTIVE"
},

]