
export let filterData = {
    laptop: [
        {
            id: "brand",
            title: "Brand",
            type: "checkbox",
            options: [
                "Asus",
                "Acer",
                "Apple",
                "Dell",
            ],
        },
        {
            id: "ram",
            title: "RAM",
            type: "checkbox",
            options: [
                "32 GB",
                "16 GB",
                "12 GB",
                "8 GB",
            ],
        },

        {
            id: "screensize",
            title: "screensize",
            type: "checkbox",
            options: [
                "13 - 13.9",
                "14 - 14.9",
                "15 - 15.9",
                "16 - 16.9",
            ],
        },

        {
            id: "processor",
            title: "Processor",
            type: "checkbox",
            options: [
                "Intel Core i5",
                "Intel Core i7",
                "Intel Core i9",
                "AMD Ryzen 9",
            ],
        },

        {
            id: "gpuBrand",
            title: "GPU Brand",
            type: "checkbox",
            options: [
                "NVIDA",
                "Intel",
                "AMD",
                "Apple",
            ],
        },

        {
            id: "drivesize",
            title: "Drive Size",
            type: "checkbox",
            options: [
                "512GB",
                "256GB",
                "64GB",
                "128GB",
            ],
        },
    ],

    mobile: [
        {
            id: "brand",
            title: "Brand",
            type: "checkbox",
            options: ["Apple", "Samsung", "Xiaomi", "Google"],
        },
        {
            id: "storage",
            title: "Storage",
            type: "checkbox",
            options: ["128 GB", "256 GB", "512 GB", "1 TB"],
        },
        {
            id: "ram",
            title: "RAM",
            type: "checkbox",
            options: ["4 GB", "6 GB", "8 GB", "12 GB"],
        },
        {
            id: "screensize",
            title: "Screen Size",
            type: "checkbox",
            options: ["Under 6", "6 - 6.4", "6.5 - 6.9", "7 and above"],
        },
    ],

    tablet: [
        {
            id: "brand",
            title: "Brand",
            type: "checkbox",
            options: ["Apple", "Samsung", "Lenovo", "Xiaomi"],
        },
        {
            id: "storage",
            title: "Storage",
            type: "checkbox",
            options: ["64 GB", "128 GB", "256 GB", "512 GB"],
        },
        {
            id: "ram",
            title: "RAM",
            type: "checkbox",
            options: ["4 GB", "6 GB", "8 GB", "12 GB"],
        },
        {
            id: "screensize",
            title: "Screen Size",
            type: "checkbox",
            options: ["8 - 9", "9 - 10", "10 - 11", "11 - 13"],
        },
    ],

    audio: [
        {
            id: "brand",
            title: "Brand",
            type: "checkbox",
            options: ["Sony", "JBL", "Bose", "Apple"],
        },
        {
            id: "type",
            title: "Type",
            type: "checkbox",
            options: ["Headphones", "Earbuds", "Speakers", "Soundbar"],
        },
        {
            id: "connection",
            title: "Connection",
            type: "checkbox",
            options: ["Bluetooth", "Wireless", "Wired"],
        },
        {
            id: "noiseCancellation",
            title: "Noise Cancellation",
            type: "checkbox",
            options: ["Yes", "No"],
        },
    ],

    wearable: [
        {
            id: "brand",
            title: "Brand",
            type: "checkbox",
            options: ["Apple", "Samsung", "Xiaomi", "Garmin"],
        },
        {
            id: "type",
            title: "Type",
            type: "checkbox",
            options: ["Smartwatch", "Smart Band", "Smart Ring"],
        },
        {
            id: "connectivity",
            title: "Connectivity",
            type: "checkbox",
            options: ["Bluetooth", "Wi-Fi", "GPS", "LTE"],
        },
        {
            id: "compatibility",
            title: "Compatibility",
            type: "checkbox",
            options: ["iOS", "Android", "Both"],
        },
    ],

    camera: [
        {
            id: "brand",
            title: "Brand",
            type: "checkbox",
            options: ["Canon", "Nikon", "Sony", "Fujifilm"],
        },
        {
            id: "type",
            title: "Camera Type",
            type: "checkbox",
            options: ["DSLR", "Mirrorless", "Compact", "Action Camera"],
        },
        {
            id: "resolution",
            title: "Resolution",
            type: "checkbox",
            options: ["12 MP", "24 MP", "48 MP", "50 MP"],
        },
        {
            id: "videoResolution",
            title: "Video Resolution",
            type: "checkbox",
            options: ["Full HD", "4K", "6K", "8K"],
        },
    ],

    gaming: [
        {
            id: "brand",
            title: "Brand",
            type: "checkbox",
            options: ["Sony", "Microsoft", "Nintendo", "Razer"],
        },
        {
            id: "type",
            title: "Type",
            type: "checkbox",
            options: ["Console", "Controller", "Gaming Headset", "Gaming Keyboard"],
        },
        {
            id: "platform",
            title: "Platform",
            type: "checkbox",
            options: ["PlayStation", "Xbox", "Nintendo Switch", "PC"],
        },
        {
            id: "connectivity",
            title: "Connectivity",
            type: "checkbox",
            options: ["Wired", "Wireless", "Bluetooth"],
        },
    ],

    network: [
        {
            id: "brand",
            title: "Brand",
            type: "checkbox",
            options: ["TP-Link", "Asus", "Netgear", "D-Link"],
        },
        {
            id: "type",
            title: "Device Type",
            type: "checkbox",
            options: ["Router", "Modem", "Range Extender", "Network Switch"],
        },
        {
            id: "wifiStandard",
            title: "Wi-Fi Standard",
            type: "checkbox",
            options: ["Wi-Fi 5", "Wi-Fi 6", "Wi-Fi 6E", "Wi-Fi 7"],
        },
        {
            id: "frequency",
            title: "Frequency",
            type: "checkbox",
            options: ["2.4 GHz", "5 GHz", "Dual Band", "Tri Band"],
        },
    ],

    accessories: [
        {
            id: "brand",
            title: "Brand",
            type: "checkbox",
            options: ["Apple", "Samsung", "Anker", "Baseus"],
        },
        {
            id: "type",
            title: "Accessory Type",
            type: "checkbox",
            options: ["Charger", "Cable", "Power Bank", "Case"],
        },
        {
            id: "connection",
            title: "Connection",
            type: "checkbox",
            options: ["USB-C", "USB-A", "Lightning", "Wireless"],
        },
        {
            id: "compatibility",
            title: "Compatibility",
            type: "checkbox",
            options: ["Mobile", "Laptop", "Tablet", "Universal"],
        },
    ],
};
